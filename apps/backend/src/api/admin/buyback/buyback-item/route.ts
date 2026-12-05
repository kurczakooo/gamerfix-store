import { randomUUID } from "node:crypto";
import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";
import { MedusaError, Modules } from "@medusajs/framework/utils";
import { BUYBACK_MODULE } from "../../../../modules/buyback";
import BuybackModuleService from "../../../../modules/buyback/service";
import { PostCreateBuybackItem } from "./validators";

const MAX_IMAGE_SIZE_BYTES = 30 * 1024 * 1024;

const imageExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/svg+xml": "svg",
} as const;

const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100) || "item";

type CreateBuybackItemInput = z.infer<typeof PostCreateBuybackItem>;

export const POST = async (
  req: MedusaRequest<CreateBuybackItemInput>,
  res: MedusaResponse,
) => {
  const { image_url, options, ...itemData } = req.validatedBody;
  const imageMatch = image_url.match(
    /^data:(image\/(?:jpeg|png|gif|webp|heic|svg\+xml));base64,([A-Za-z0-9+/]+={0,2})$/,
  );

  if (!imageMatch) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "A supported base64 image data URL is required",
    );
  }

  const [, mimeType, content] = imageMatch;
  const imageBuffer = Buffer.from(content, "base64");

  if (!imageBuffer.length || imageBuffer.length > MAX_IMAGE_SIZE_BYTES) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "The image must be smaller than 30 MB",
    );
  }

  const extension = imageExtensions[mimeType as keyof typeof imageExtensions];
  const timestamp = new Date().toISOString().replace(/\D/g, "");
  const filename = `buyback-${slugify(itemData.name)}-${timestamp}-${randomUUID()}.${extension}`;
  const fileModuleService = req.scope.resolve(Modules.FILE);
  const uploadedFile = await fileModuleService.createFiles({
    filename,
    mimeType,
    content,
    access: "public",
  });

  const buybackService: BuybackModuleService =
    req.scope.resolve(BUYBACK_MODULE);
  let createdItemId: string | undefined;

  try {
    const item = await buybackService.createBuybackItems({
      ...itemData,
      image_url: uploadedFile.url,
    });
    createdItemId = item.id;

    const createdOptions = await buybackService.createBuybackItemOptions(
      options.map((option) => ({
        ...option,
        buyback_item_id: item.id,
      })),
    );

    return res.status(201).json({
      buyback_item: {
        ...item,
        options: createdOptions,
      },
    });
  } catch (error) {
    const cleanupTasks: Promise<unknown>[] = [
      fileModuleService.deleteFiles(uploadedFile.id),
    ];

    if (createdItemId) {
      cleanupTasks.push(buybackService.deleteBuybackItems([createdItemId]));
    }

    await Promise.allSettled(cleanupTasks);
    throw error;
  }
};

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve("query");

  const { data: buybackItems, metadata: { count, take, skip } = {} } =
    await query.graph({
      entity: "buyback_item",
      ...req.queryConfig,
      pagination: {
        ...req.queryConfig.pagination,
        order: {
          created_at: "DESC",
        },
      },
    });

  res.json({
    buyback_items: buybackItems,
    count,
    limit: take,
    offset: skip,
  });
};

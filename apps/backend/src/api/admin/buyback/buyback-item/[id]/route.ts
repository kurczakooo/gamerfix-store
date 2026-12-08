import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError, Modules } from "@medusajs/framework/utils";
import { BUYBACK_MODULE } from "../../../../../modules/buyback";
import BuybackModuleService from "../../../../../modules/buyback/service";
import { createBuybackImageFilename, getFileKeyFromUrls } from "../image-utils";
import type { z } from "@medusajs/framework/zod";
import { PatchBuybackItem } from "../validators";

const MAX_IMAGE_SIZE_BYTES = 30 * 1024 * 1024;

const imageExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/svg+xml": "svg",
} as const;

type PatchBuybackItemInput = z.infer<typeof PatchBuybackItem>;

export const PATCH = async (
  req: MedusaRequest<PatchBuybackItemInput>,
  res: MedusaResponse,
) => {
  const itemId = req.params.id;
  const { id, name, description, image_url, active } = req.validatedBody;

  if (id !== itemId) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "The body id must match the buyback item id in the URL",
    );
  }

  const buybackService: BuybackModuleService =
    req.scope.resolve(BUYBACK_MODULE);
  const [existingItem] = await buybackService.listBuybackItems(
    { id: itemId },
    { select: ["id", "image_url"] },
  );

  if (!existingItem) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Buyback item ${itemId} was not found`,
    );
  }

  const fileModuleService = req.scope.resolve(Modules.FILE);
  let updatedImageUrl = existingItem.image_url;
  let uploadedFileKey: string | undefined;

  if (image_url !== existingItem.image_url) {
    const imageMatch = image_url.match(
      /^data:(image\/(?:jpeg|png|gif|webp|heic|svg\+xml));base64,([A-Za-z0-9+/]+={0,2})$/,
    );

    if (!imageMatch) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "A supported base64 image data URL or the current image URL is required",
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
    const uploadedFile = await fileModuleService.createFiles({
      filename: createBuybackImageFilename(name, extension),
      mimeType,
      content,
      access: "public",
    });
    updatedImageUrl = uploadedFile.url;
    uploadedFileKey = uploadedFile.id;
  }

  let updatedItem;

  try {
    updatedItem = await buybackService.updateBuybackItems({
      id: itemId,
      name,
      description,
      image_url: updatedImageUrl,
      active,
    });
  } catch (error) {
    if (uploadedFileKey) {
      await fileModuleService
        .deleteFiles(uploadedFileKey)
        .catch(() => undefined);
    }
    throw error;
  }

  if (uploadedFileKey) {
    const previousFileKey = getFileKeyFromUrls(
      existingItem.image_url,
      updatedImageUrl,
      uploadedFileKey,
    );

    if (!previousFileKey) {
      req.scope
        .resolve("logger")
        .warn(`Could not identify previous image for buyback item ${itemId}`);
    } else {
      try {
        await fileModuleService.deleteFiles(previousFileKey);
      } catch {
        req.scope
          .resolve("logger")
          .warn(`Could not delete previous image for buyback item ${itemId}`);
      }
    }
  }

  return res.status(200).json({ buyback_item: updatedItem });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const buybackService: BuybackModuleService =
    req.scope.resolve(BUYBACK_MODULE);
  const itemId = req.params.id;

  const items = await buybackService.listBuybackItems(
    { id: itemId },
    { select: ["id"] },
  );

  if (!items.length) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Buyback item ${itemId} was not found`,
    );
  }

  const options = await buybackService.listBuybackItemOptions(
    { buyback_item_id: itemId },
    { select: ["id"] },
  );

  if (options.length) {
    await buybackService.deleteBuybackItemOptions(
      options.map((option) => option.id),
    );
  }

  await buybackService.deleteBuybackItems([itemId]);

  return res.status(200).json({
    id: itemId,
    deleted: true,
    deleted_options: options.length,
  });
};

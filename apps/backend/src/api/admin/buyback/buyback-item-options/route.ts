import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";
import { MedusaError } from "@medusajs/framework/utils";
import { BUYBACK_MODULE } from "../../../../modules/buyback";
import BuybackModuleService from "../../../../modules/buyback/service";
import { PostCreateBuybackItemOption } from "./validators";

type CreateBuybackItemOptionInput = z.infer<typeof PostCreateBuybackItemOption>;

export const POST = async (
  req: MedusaRequest<CreateBuybackItemOptionInput>,
  res: MedusaResponse,
) => {
  const { buyback_item_id, name, description, buy_price, active } =
    req.validatedBody;
  const buybackService: BuybackModuleService =
    req.scope.resolve(BUYBACK_MODULE);
  const [parentItem] = await buybackService.listBuybackItems(
    { id: buyback_item_id },
    { select: ["id"] },
  );

  if (!parentItem) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Buyback item ${buyback_item_id} was not found`,
    );
  }

  const buybackItemOption = await buybackService.createBuybackItemOptions({
    buyback_item_id,
    name,
    description,
    buy_price,
    active,
  });

  return res.status(201).json({ buyback_item_option: buybackItemOption });
};

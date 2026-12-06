import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { BUYBACK_MODULE } from "../../../../../modules/buyback";
import BuybackModuleService from "../../../../../modules/buyback/service";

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

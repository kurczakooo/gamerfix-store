import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { BUYBACK_MODULE } from "../../../../../modules/buyback";
import BuybackModuleService from "../../../../../modules/buyback/service";

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const optionId = req.params.id;
  const buybackService: BuybackModuleService =
    req.scope.resolve(BUYBACK_MODULE);
  const [option] = await buybackService.listBuybackItemOptions(
    { id: optionId },
    { select: ["id"] },
  );

  if (!option) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Buyback item option ${optionId} was not found`,
    );
  }

  await buybackService.deleteBuybackItemOptions([optionId]);

  return res.status(200).json({ id: optionId, deleted: true });
};

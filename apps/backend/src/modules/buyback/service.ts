import { MedusaService } from "@medusajs/framework/utils";
import { BuybackItem } from "./models/buyback-item";
import { BuybackItemOptions } from "./models/buyback-item-options";

class BuybackModuleService extends MedusaService({
  BuybackItem,
  BuybackItemOptions,
}) {}

export default BuybackModuleService;

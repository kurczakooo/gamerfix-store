import { MedusaService } from "@medusajs/framework/utils";
import { BuybackItem } from "./models/buyback-item";
import { BuybackItemOptions } from "./models/buyback-item-options";
import { BuybackTicket } from "./models/buyback-ticket";

class BuybackModuleService extends MedusaService({
  BuybackItem,
  BuybackItemOptions,
  BuybackTicket,
}) {}

export default BuybackModuleService;

import { model } from "@medusajs/framework/utils";
import { BuybackItem } from "./buyback-item";

export const BuybackItemOptions = model
  .define("buyback_item_options", {
    id: model.id().primaryKey(),
    name: model.text().searchable(),
    description: model.text().searchable(),
    buy_price: model.number(),
    active: model.boolean().default(true),
    buyback_item: model.belongsTo(() => BuybackItem, {
      mappedBy: "option",
    }),
  })
  .checks([
    {
      name: "limit_name_length",
      expression: (columns) => `LENGTH(${columns.name}) <= 512`,
    },
    {
      name: "limit_description_length",
      expression: (columns) => `LENGTH(${columns.description}) <= 8192`,
    },
    {
      name: "limit_buy_price",
      expression: (columns) => `${columns.buy_price} >= 0`,
    },
  ]);

import { model } from "@medusajs/framework/utils";
import { BuybackItemOptions } from "./buyback-item-options";

export const BuybackItem = model
  .define("buyback_item", {
    id: model.id().primaryKey(),
    name: model.text().searchable(),
    handle: model.text().searchable(),
    description: model.text().searchable(),
    image_url: model.text().searchable(),
    active: model.boolean().default(true),
    option: model.hasMany(() => BuybackItemOptions, {
      mappedBy: "buyback_item",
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
      name: "limit_image_url_length",
      expression: (columns) => `LENGTH(${columns.image_url}) <= 2048`,
    },
  ]);

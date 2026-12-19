import { model } from "@medusajs/framework/utils";

export const BuybackTicket = model
  .define("buyback_ticket", {
    id: model.id().primaryKey(),
    name: model.text().searchable(),
    email: model.text().searchable(),
    phone: model.text().nullable(),
    item_name: model.text().searchable(),
    parcel_number: model.text().nullable(),
    additional_info: model.text().nullable(),
    admin_notes: model.text().nullable(),
    offer: model.number().searchable().nullable(),
    final_payment: model.number().searchable().nullable(),
    closed: model.boolean().default(false),
  })
  .checks([
    {
      name: "limit_name_length",
      expression: (columns) => `LENGTH(${columns.name}) <= 512`,
    },
    {
      name: "limit_email_length",
      expression: (columns) => `LENGTH(${columns.email}) <= 50`,
    },
    {
      name: "limit_phone_length",
      expression: (columns) => `LENGTH(${columns.phone}) <= 20`,
    },
    {
      name: "limit_item_name_length",
      expression: (columns) => `LENGTH(${columns.item_name}) <= 96`,
    },
    {
      name: "limit_parcel_number_length",
      expression: (columns) => `LENGTH(${columns.parcel_number}) <= 50`,
    },
    {
      name: "limit_additional_info_length",
      expression: (columns) => `LENGTH(${columns.additional_info}) <= 2048`,
    },
    {
      name: "limit_admin_notes_length",
      expression: (columns) => `LENGTH(${columns.admin_notes}) <= 4096`,
    },
  ]);

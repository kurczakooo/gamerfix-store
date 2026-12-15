import { z } from "@medusajs/framework/zod";

export const PostCreateBuybackTicket = z.object({
  name: z.string().max(50),
  email: z.string().max(50),
  phone: z.string().max(20).nullable(),
  item_name: z.string().max(96),
  parcel_number: z.string().max(50).nullable(),
  additional_info: z.string().max(2048).nullable(),
});

export const PatchClosedBuybackTicket = z.object({
  closed: z.boolean(),
});

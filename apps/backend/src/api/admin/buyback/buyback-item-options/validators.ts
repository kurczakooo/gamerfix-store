import { z } from "@medusajs/framework/zod";

export const PostCreateBuybackItemOption = z.object({
  id: z.string().trim().min(1),
  buyback_item_id: z.string().trim().min(1),
  name: z.string().trim().min(1).max(512),
  description: z.string().trim().min(1).max(8192),
  buy_price: z.number().nonnegative(),
  active: z.boolean().default(true),
});

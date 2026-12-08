import { z } from "@medusajs/framework/zod";

const imageDataUrlPattern =
  /^data:image\/(?:jpeg|png|gif|webp|heic|svg\+xml);base64,[A-Za-z0-9+/]+={0,2}$/;

export const PostCreateBuybackItem = z.object({
  name: z.string().trim().min(1).max(512),
  description: z.string().trim().min(1).max(8192),
  image_url: z
    .string()
    .max(42 * 1024 * 1024)
    .regex(
      imageDataUrlPattern,
      "A supported base64 image data URL is required",
    ),
  active: z.boolean().default(true),
  options: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(512),
        description: z.string().trim().min(1).max(8192),
        buy_price: z.number().nonnegative(),
        active: z.boolean().default(true),
      }),
    )
    .min(1, "At least one buyback item option is required"),
});

export const PatchBuybackItem = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(1).max(512),
  description: z.string().trim().min(1).max(8192),
  image_url: z
    .string()
    .trim()
    .min(1)
    .max(42 * 1024 * 1024),
  active: z.boolean(),
});

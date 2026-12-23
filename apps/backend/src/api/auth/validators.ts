import { z } from "@medusajs/framework/zod";

const passwordMessage =
  "Hasło musi mieć co najmniej 8 znaków, zawierać cyfrę i wielką literę.";

export const PostCustomerRegistration = z
  .object({
    password: z
      .string()
      .min(8, passwordMessage)
      .regex(/[0-9]/, passwordMessage)
      .regex(/\p{Lu}/u, passwordMessage),
  })
  .passthrough();

import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";

import { createBuybackTicketWorkflow } from "../../../../workflows/buyback/create-buyback-ticket";
import { PostCreateBuybackTicket } from "../../../admin/buyback/buyback-tickets/validators";

type PostCreateBuybackTicketType = z.infer<typeof PostCreateBuybackTicket>;

export const POST = async (
  req: MedusaRequest<PostCreateBuybackTicketType>,
  res: MedusaResponse,
) => {
  const { result } = await createBuybackTicketWorkflow(req.scope).run({
    input: req.validatedBody,
  });

  res.json({ ticket: result });
};

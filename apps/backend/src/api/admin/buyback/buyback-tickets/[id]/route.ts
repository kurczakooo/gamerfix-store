import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";

import { updateBuybackTicketClosedWorkflow } from "../../../../../workflows/buyback/update-buyback-ticket-closed";
import { PatchClosedBuybackTicket } from "../validators";

type PatchClosedBuybackTicketType = z.infer<
  typeof PatchClosedBuybackTicket
>;

export const PATCH = async (
  req: MedusaRequest<PatchClosedBuybackTicketType>,
  res: MedusaResponse,
) => {
  const { result } = await updateBuybackTicketClosedWorkflow(req.scope).run({
    input: {
      id: req.params.id,
      closed: req.validatedBody.closed,
    },
  });

  res.json({
    ticket: result,
  });
};

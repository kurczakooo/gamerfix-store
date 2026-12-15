import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";

import { deleteBuybackTicketWorkflow } from "../../../../../workflows/buyback/delete-buyback-ticket";
import { updateBuybackTicketClosedWorkflow } from "../../../../../workflows/buyback/update-buyback-ticket-closed";
import { PatchClosedBuybackTicket } from "../validators";

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  await deleteBuybackTicketWorkflow(req.scope).run({
    input: {
      id: req.params.id,
    },
  });

  res.status(200).json({
    id: req.params.id,
    deleted: true,
  });
};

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

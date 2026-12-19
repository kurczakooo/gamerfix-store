import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";

import { updateBuybackTicketWorkflow } from "../../../../../../workflows/buyback/update-buyback-ticket";
import { PatchBuybackTicket } from "../../validators";

type PatchBuybackTicketType = z.infer<typeof PatchBuybackTicket>;

export const PATCH = async (
  req: MedusaRequest<PatchBuybackTicketType>,
  res: MedusaResponse,
) => {
  const { result } = await updateBuybackTicketWorkflow(req.scope).run({
    input: {
      id: req.params.id,
      name: req.validatedBody.name,
      email: req.validatedBody.email,
      phone: req.validatedBody.phone,
      item_name: req.validatedBody.item_name,
      parcel_number: req.validatedBody.parcel_number,
      additional_info: req.validatedBody.additional_info,
      offer: req.validatedBody.offer,
      final_payment: req.validatedBody.final_payment,
      admin_notes: req.validatedBody.admin_notes,
      closed: req.validatedBody.closed,
    },
  });

  res.json({
    ticket: result,
  });
};

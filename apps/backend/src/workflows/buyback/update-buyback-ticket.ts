import {
  createStep,
  StepResponse,
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { BUYBACK_MODULE } from "../../modules/buyback";
import BuybackModuleService from "../../modules/buyback/service";

export type UpdateBuybackTicketInput = {
  id: string;
  name?: string;
  email?: string;
  phone?: string | null;
  item_name?: string;
  parcel_number?: string | null;
  additional_info?: string | null;
  offer?: number | null;
  final_payment?: number | null;
  admin_notes?: string | null;
  closed?: boolean;
};

export const updateBuybackTicketStep = createStep(
  "update-buyback-ticket-step",
  async (input: UpdateBuybackTicketInput, { container }) => {
    const buybackModuleService: BuybackModuleService =
      container.resolve(BUYBACK_MODULE);

    const ticket = await buybackModuleService.updateBuybackTickets({
      id: input.id,
      ...(input.name !== undefined && { name: input.name }),
      ...(input.email !== undefined && { email: input.email }),
      ...(input.phone !== undefined && { phone: input.phone }),
      ...(input.item_name !== undefined && { item_name: input.item_name }),
      ...(input.parcel_number !== undefined && { parcel_number: input.parcel_number }),
      ...(input.additional_info !== undefined && { additional_info: input.additional_info }),
      ...(input.offer !== undefined && { offer: input.offer }),
      ...(input.final_payment !== undefined && { final_payment: input.final_payment }),
      ...(input.admin_notes !== undefined && { admin_notes: input.admin_notes }),
      ...(input.closed !== undefined && { closed: input.closed }),
    });

    return new StepResponse(ticket);
  },
);

export const updateBuybackTicketWorkflow = createWorkflow(
  "update-buyback-ticket",
  (input: UpdateBuybackTicketInput) => {
    const ticket = updateBuybackTicketStep(input);

    return new WorkflowResponse(ticket);
  },
);

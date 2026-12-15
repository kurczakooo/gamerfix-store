import {
  createStep,
  StepResponse,
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { BUYBACK_MODULE } from "../../modules/buyback";
import BuybackModuleService from "../../modules/buyback/service";

export type UpdateBuybackTicketClosedInput = {
  id: string;
  closed: boolean;
};

export const updateBuybackTicketClosedStep = createStep(
  "update-buyback-ticket-closed-step",
  async (input: UpdateBuybackTicketClosedInput, { container }) => {
    const buybackModuleService: BuybackModuleService =
      container.resolve(BUYBACK_MODULE);

    const ticket = await buybackModuleService.updateBuybackTickets({
      id: input.id,
      closed: input.closed,
    });

    return new StepResponse(ticket);
  },
);

export const updateBuybackTicketClosedWorkflow = createWorkflow(
  "update-buyback-ticket-closed",
  (input: UpdateBuybackTicketClosedInput) => {
    const ticket = updateBuybackTicketClosedStep(input);

    return new WorkflowResponse(ticket);
  },
);

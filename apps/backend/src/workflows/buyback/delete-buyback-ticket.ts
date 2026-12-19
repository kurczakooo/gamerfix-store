import {
  createStep,
  StepResponse,
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { BUYBACK_MODULE } from "../../modules/buyback";
import BuybackModuleService from "../../modules/buyback/service";

export type DeleteBuybackTicketStepInput = {
  id: string;
};

export const deleteBuybackTicketStep = createStep(
  "delete-buyback-ticket-step",
  async ({ id }: DeleteBuybackTicketStepInput, { container }) => {
    const buybackModuleService: BuybackModuleService =
      container.resolve(BUYBACK_MODULE);

    await buybackModuleService.deleteBuybackTickets(id);

    return new StepResponse(id);
  },
);

export const deleteBuybackTicketWorkflow = createWorkflow(
  "delete-buyback-ticket",
  (input: DeleteBuybackTicketStepInput) => {
    deleteBuybackTicketStep(input);

    return new WorkflowResponse(void 0);
  },
);

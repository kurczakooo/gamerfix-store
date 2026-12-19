import {
  createStep,
  StepResponse,
  createWorkflow,
  WorkflowResponse,
  transform,
} from "@medusajs/framework/workflows-sdk";
import { sendNotificationsStep } from "@medusajs/medusa/core-flows";
import { BUYBACK_MODULE } from "../../modules/buyback";
import BuybackModuleService from "../../modules/buyback/service";

const adminEmail = "serwis.gamefix@gmail.com";

export type CreateBuybackTicketStepInput = {
  name: string;
  email: string;
  phone: string | null;
  item_name: string;
  parcel_number: string | null;
  additional_info: string | null;
};

export const createBuybackTicketStep = createStep(
  "create-buyback-ticket-step",
  async (input: CreateBuybackTicketStepInput, { container }) => {
    const buybackModuleService: BuybackModuleService =
      container.resolve(BUYBACK_MODULE);

    const inquiry = await buybackModuleService.createBuybackTickets({
      name: input.name,
      email: input.email,
      phone: input.phone,
      item_name: input.item_name,
      parcel_number: input.parcel_number,
      additional_info: input.additional_info,
      closed: false,
    });

    return new StepResponse(inquiry, inquiry.id);
  },
);

export const createBuybackTicketWorkflow = createWorkflow(
  "create-buyback-ticket",
  (input: CreateBuybackTicketStepInput) => {
    const buybackTicket = createBuybackTicketStep(input);

    // const notifications = transform({ buybackTicket }, ({ buybackTicket }) => {
    //   const storeUrl = "https://gamerfix.pl";
    //   const adminUrl = "https://api.gamerfix.pl/app/inquiries";

    //   return [
    //     {
    //       to: adminEmail,
    //       channel: "email",
    //       template: "inquiry-created",
    //       data: {
    //         inquiry: {
    //           clientName: buybackTicket.name,
    //           date: new Date(buybackTicket.created_at).toLocaleString("pl-PL", {
    //             dateStyle: "long",
    //             timeStyle: "short",
    //           }),
    //           storeUrl,
    //           inquiriesUrl: adminUrl,
    //         },
    //       },
    //     },
    //   ];
    // });

    // sendNotificationsStep(notifications);

    return new WorkflowResponse(buybackTicket);
  },
);

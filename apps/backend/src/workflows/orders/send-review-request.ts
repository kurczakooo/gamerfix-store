import {
  createWorkflow,
  when,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import {
  sendNotificationsStep,
  useQueryGraphStep,
} from "@medusajs/medusa/core-flows";

export type SendReviewRequestWorkflowInput = {
  id: string;
};

export const sendReviewRequestWorkflow = createWorkflow(
  "send-review-request",
  ({ id }: SendReviewRequestWorkflowInput) => {
    const { data: orders } = useQueryGraphStep({
      entity: "order",
      fields: ["id", "display_id", "created_at", "email", "shipping_address.*"],
      filters: { id },
      options: { throwIfKeyNotFound: true },
    });

    const notification = when({ orders }, ({ orders }) => !!orders[0]).then(
      () =>
        sendNotificationsStep([
          {
            to: orders[0].email!,
            channel: "email",
            template: "review-request",
            data: {
              order: orders[0],
              storeUrl: "https://gamerfix.pl",
              googleReviewUrl:
                "https://g.page/r/CbH5lPMo0DcgEAE/review?utm_source=gbp&utm_medium=reviews&utm_campaign=qr",
            },
          },
        ]),
    );

    return new WorkflowResponse({ notification });
  },
);

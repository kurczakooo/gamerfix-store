import {
  createWorkflow,
  when,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import {
  sendNotificationsStep,
  useQueryGraphStep,
} from "@medusajs/medusa/core-flows";

export type SendOrderShippedWorkflowInput = {
  id: string;
  trackingNumber?: string;
  trackingUrl?: string;
};

export const sendOrderShippedWorkflow = createWorkflow(
  "send-order-shipped",
  ({ id, trackingNumber, trackingUrl }: SendOrderShippedWorkflowInput) => {
    const { data: orders } = useQueryGraphStep({
      entity: "order",
      fields: [
        "id",
        "display_id",
        "created_at",
        "email",
        "items.*",
        "shipping_address.*",
        "shipping_methods.*",
        "metadata",
      ],
      filters: { id },
      options: { throwIfKeyNotFound: true },
    });

    const notification = when({ orders }, ({ orders }) => !!orders[0]).then(
      () =>
        sendNotificationsStep([
          {
            to: orders[0].email!,
            channel: "email",
            template: "order-shipped",
            data: {
              order: orders[0],
              storeUrl: "https://gamerfix.pl",
              trackingNumber,
              trackingUrl,
              googleReviewUrl:
                "https://g.page/r/CbH5lPMo0DcgEAE/review?utm_source=gbp&utm_medium=reviews&utm_campaign=qr",
            },
          },
        ]),
    );

    return new WorkflowResponse({ notification });
  },
);

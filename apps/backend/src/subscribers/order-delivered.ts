import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import { sendReviewRequestWorkflow } from "../workflows/orders/send-review-request";

export default async function orderDeliveredHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  const { data: fulfillments } = await query.graph({
    entity: "fulfillment",
    fields: ["id", "order.id"],
    filters: { id: data.id },
  });

  const orderId = fulfillments[0]?.order?.id;

  if (!orderId) {
    throw new Error(`Could not find an order for fulfillment ${data.id}`);
  }

  await sendReviewRequestWorkflow(container).run({
    input: { id: orderId },
  });
}

export const config: SubscriberConfig = {
  event: "delivery.created",
};

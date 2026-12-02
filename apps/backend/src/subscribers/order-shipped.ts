import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import { sendOrderShippedWorkflow } from "../workflows/orders/send-order-shipped";

export default async function orderShippedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string; no_notification?: boolean }>) {
  if (data.no_notification) {
    return;
  }

  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  const { data: fulfillments } = await query.graph({
    entity: "fulfillment",
    fields: ["id", "order.id", "labels.tracking_number", "labels.tracking_url"],
    filters: { id: data.id },
  });

  const fulfillment = fulfillments[0];
  const orderId = fulfillment?.order?.id;

  if (!orderId) {
    throw new Error(`Could not find an order for fulfillment ${data.id}`);
  }

  await sendOrderShippedWorkflow(container).run({
    input: {
      id: orderId,
      trackingNumber: fulfillment.labels?.[0]?.tracking_number,
      trackingUrl: fulfillment.labels?.[0]?.tracking_url,
    },
  });
}

export const config: SubscriberConfig = {
  event: "shipment.created",
};

import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Button, Container, Heading, Input, Text, toast } from "@medusajs/ui";
import { Trash } from "@medusajs/icons";
import { useState } from "react";
import { sdk } from "../../lib/sdk";

export default function DeleteOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const trimmedOrderId = orderId.trim();

    if (!trimmedOrderId) {
      toast.error("Please enter an order ID");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete order "${trimmedOrderId}"? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setIsDeleting(true);

      await sdk.client.fetch(
        `/admin/order-deletion/${encodeURIComponent(trimmedOrderId)}`,
        {
          method: "DELETE",
        },
      );

      toast.success(`Order ${trimmedOrderId} successfully deleted`);
      setOrderId("");
    } catch (error) {
      console.error("Failed to delete order:", error);

      const message = error instanceof Error ? error.message : "Unknown error";

      toast.error(`Failed to delete order: ${message}`);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Container className="divide-y p-0">
      <div className="px-6 py-4">
        <Heading>Delete Order</Heading>
        <Text size="small" className="text-ui-fg-subtle mt-1">
          {
            "Permanently delete an order using its ID. To obtain the order ID, go to order -> details -> JSON -> (first line) order_id"
          }
        </Text>
      </div>

      <div className="flex flex-col gap-4 px-6 py-6">
        <div className="flex flex-col gap-2">
          <Text size="small" weight="plus">
            Order ID
          </Text>

          <Input
            placeholder="e.g. order_01..."
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            disabled={isDeleting}
          />
        </div>

        <div className="flex justify-end">
          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={!orderId.trim() || isDeleting}
            isLoading={isDeleting}
          >
            Delete order
          </Button>
        </div>

        <div className="rounded-lg border border-ui-border-base bg-ui-bg-subtle p-4">
          <Text size="xlarge" weight="plus">
            Warning
          </Text>
          <Text size="base" className="text-ui-fg-subtle mt-1">
            Deleting an order is permanent and cannot be undone. Make sure you
            enter the correct order ID before proceeding.
          </Text>
        </div>
      </div>
    </Container>
  );
}

export const config = defineRouteConfig({
  icon: Trash,
  label: "Delete Order",
});

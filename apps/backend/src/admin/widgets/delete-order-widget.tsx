import { defineWidgetConfig } from "@medusajs/admin-sdk";
import { AdminOrder, DetailWidgetProps } from "@medusajs/framework/types";
import { Button, Container, toast } from "@medusajs/ui";
import { useState } from "react";
import { sdk } from "../lib/sdk";

const DeleteOrderWidget = ({ data }: DetailWidgetProps<AdminOrder>) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete order "${data.id}"? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setIsDeleting(true);

      await sdk.client.fetch(
        `/admin/order-deletion/${encodeURIComponent(data.id)}`,
        { method: "DELETE" },
      );

      toast.success(`Order ${data.id} successfully deleted`);
      window.location.assign("/app/orders");
    } catch (error) {
      console.error("Failed to delete order:", error);

      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error(`Failed to delete order: ${message}`);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Container className="flex justify-end p-4">
      <Button
        type="button"
        variant="danger"
        onClick={handleDelete}
        disabled={isDeleting}
        isLoading={isDeleting}
      >
        Delete order
      </Button>
    </Container>
  );
};

export const config = defineWidgetConfig({
  zone: "order.details.side.after",
});

export default DeleteOrderWidget;

import {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";

export const DELETE = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse,
) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "Order ID is required",
    });
  }

  try {
    const orderModuleService = req.scope.resolve(Modules.ORDER);

    await orderModuleService.deleteOrders([id]);

    return res.status(200).json({
      id,
      object: "order",
      deleted: true,
    });
  } catch (error) {
    console.error("Failed to delete order:", error);

    throw error;
  }
};

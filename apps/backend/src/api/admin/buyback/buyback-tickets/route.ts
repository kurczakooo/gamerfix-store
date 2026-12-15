import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve("query");

  const { data: buybackTickets, metadata: { count, take, skip } = {} } =
    await query.graph({
      entity: "buyback_ticket",
      ...req.queryConfig,
      pagination: {
        ...req.queryConfig.pagination,
        order: {
          created_at: "DESC",
        },
      },
    });

  res.json({
    buyback_tickets: buybackTickets,
    count,
    limit: take,
    offset: skip,
  });
};

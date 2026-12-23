import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve("query");

  const { data: buybackItems, metadata: { count, take, skip } = {} } =
    await query.graph({
      entity: "buyback_item",
      ...req.queryConfig,
      filters: { active: true },
      pagination: {
        ...req.queryConfig.pagination,
        order: {
          created_at: "DESC",
        },
      },
    });

  res.json({
    buyback_items: buybackItems,
    count,
    limit: take,
    offset: skip,
  });
};

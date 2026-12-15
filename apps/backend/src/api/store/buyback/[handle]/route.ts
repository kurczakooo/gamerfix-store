import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve("query");
  const { data: items } = await query.graph({
    entity: "buyback_item",
    ...req.queryConfig,
    filters: {
      ...req.queryConfig.filters,
      handle: req.params.handle,
    },
    pagination: { take: 1 },
  });

  const item = items[0];

  if (!item) {
    return res.status(404).json(null);
  }

  return res.json(item);
};
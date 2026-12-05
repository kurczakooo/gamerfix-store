import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve("query");

  const { data: inquiries, metadata: { count, take, skip } = {} } =
    await query.graph({
      entity: "inquiry",
      ...req.queryConfig,
      pagination: {
        ...req.queryConfig.pagination,
        order: {
          created_at: "DESC",
        },
      },
    });

  res.json({
    inquiries,
    count,
    limit: take,
    offset: skip,
  });
};

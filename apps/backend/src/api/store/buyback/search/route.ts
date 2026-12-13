import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const search = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const requestedLimit = Number(req.query.limit);
  const requestedOffset = Number(req.query.offset);
  const limit =
    Number.isInteger(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 100)
      : 15;
  const offset =
    Number.isInteger(requestedOffset) && requestedOffset >= 0
      ? requestedOffset
      : 0;

  if (!search) {
    return res.json({
      buyback_items: [],
      options: [],
      count: 0,
      limit,
      offset,
    });
  }

  const escapedSearch = search.replace(/[\\%_]/g, "\\$&");
  const query = req.scope.resolve("query");
  const { data: buybackItems, metadata: { count, take, skip } = {} } =
    await query.graph({
      entity: "buyback_item",
      fields: [
        "id",
        "name",
        "handle",
        "description",
        "image_url",
        "active",
        "option.id",
        "option.name",
        "option.description",
        "option.buy_price",
        "option.active",
      ],
      filters: {
        $or: [
          { name: { $ilike: `%${escapedSearch}%` } },
          { description: { $ilike: `%${escapedSearch}%` } },
        ],
      },
      pagination: { take: limit, skip: offset },
    });

  const options = buybackItems.flatMap((item) =>
    item.option.map((option) => ({
      ...option,
      buyback_item_id: item.id,
      buyback_item_name: item.name,
    })),
  );

  return res.json({
    buyback_items: buybackItems,
    options,
    count,
    limit: take,
    offset: skip,
  });
};

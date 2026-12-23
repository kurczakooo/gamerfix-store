import { listBuybackItems, listBuybackItemsWithSearch } from "@lib/data/buyback"
import PaginatedItemPreview from "@modules/buyback/components/paginated-item-preview"
import BuybackSearch from "@modules/buyback/components/buyback-search"
import { Pagination } from "@modules/store/components/pagination"
const ITEM_LIMIT = 18

export default async function PaginatedItems({
  page,
  search,
}: {
  page: number
  search?: string
}) {
  const queryParams = { limit: ITEM_LIMIT, q: search }
  const listItems = search?.trim()
    ? listBuybackItemsWithSearch
    : listBuybackItems

  const {
    response: { buyback_items, count },
  } = await listItems({
    pageParam: page,
    queryParams,
  })

  const totalPages = Math.ceil(count / ITEM_LIMIT)
  // const activeItems = buyback_items.filter((item) => item.active)

  return (
    <>
      <div className="mb-6 max-w-md">
        <BuybackSearch search={search} />
      </div>
      <ul
        className="grid grid-cols-1 w-full small:grid-cols-3 gap-x-6 gap-y-6"
        data-testid="products-list"
      >
        {buyback_items.map((p) => {
          return (
            <li key={p.id}>
              <PaginatedItemPreview item={p} />
            </li>
          )
        })}
      </ul>
      {totalPages > 1 && (
        <Pagination
          data-testid="items-pagination"
          page={page}
          totalPages={totalPages}
        />
      )}
    </>
  )
}

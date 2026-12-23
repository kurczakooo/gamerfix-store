import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Button, Text } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price,+metadata",
      limit: 8,
    },
  })

  if (!pricedProducts) {
    return null
  }

  const priority = (product: HttpTypes.StoreProduct) =>
    product.metadata?.bestseller ? 2 : product.metadata?.new ? 1 : 0
  const sortedProducts = [...pricedProducts].sort(
    (a, b) => priority(b) - priority(a)
  )

  const href = collection.handle === "products" ? "/store" : "/repair-shop"
  const cta = collection.handle === "products" ? "produkty" : "usługi"

  return (
    <div className="content-container py-4 small:py-8">
      <div className="flex justify-between mb-8">
        <Text className="text-xl-semi">{collection.title}</Text>
        <InteractiveLink href={href}>Wyświetl wszystkie {cta}</InteractiveLink>
      </div>
      <ul className="grid grid-cols-2 small:grid-cols-4 gap-x-6 gap-y-6 small:gap-y-10">
        {sortedProducts.map((product) => (
          <li key={product.id}>
            <ProductPreview
              product={product}
              region={region}
              isFeatured
              smallTags={false}
            />
          </li>
        ))}
      </ul>
      <div className="flex justify-end mt-8">
        <InteractiveLink href={href}>Wyświetl wszystkie {cta}</InteractiveLink>
      </div>
    </div>
  )
}

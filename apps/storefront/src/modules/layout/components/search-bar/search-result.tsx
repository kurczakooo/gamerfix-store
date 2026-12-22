"use client"

import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PreviewPrice from "../../../products/components/product-preview/price"
import Thumbnail from "@modules/products/components/thumbnail"

export default function SearchResult({
  product,
  onResultClick,
}: {
  product: HttpTypes.StoreProduct
  onResultClick: () => void
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group" onClick={onResultClick}>
      <div className="flex flex-1 shadow-elevation-card-rest rounded-large overflow-hidden group-hover:shadow-elevation-card-hover transition-shadow ease-in-out duration-150">
        <div className="hidden small:block w-1/4 shrink-0">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="square"
            isNew={
              product.metadata && product.metadata.new
                ? product.metadata.new
                : false
            }
            bestSeller={
              product.metadata && product.metadata.bestseller
                ? product.metadata.bestseller
                : false
            }
            lastItems={
              product.metadata && product.metadata.lastItems
                ? product.metadata.lastItems
                : false
            }
          />
        </div>
        <div className="block small:hidden w-1/3 shrink-0">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="square"
            isNew={
              product.metadata && product.metadata.new
                ? product.metadata.new
                : false
            }
            bestSeller={
              product.metadata && product.metadata.bestseller
                ? product.metadata.bestseller
                : false
            }
            lastItems={
              product.metadata && product.metadata.lastItems
                ? product.metadata.lastItems
                : false
            }
            smallTags={true}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-end justify-between py-4 pr-4">
          <span
            className="w-full break-words text-right text-small-regular sm:text-large-regular text-ui-fg-subtle"
            data-testid="product-title"
          >
            {product.title}
          </span>
          <div className="mt-1 flex flex-wrap items-center justify-end gap-x-2 gap-y-1">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}

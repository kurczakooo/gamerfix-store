import Image from "next/image"
import { Text } from "@modules/common/components/ui"
import { StoreBuybackItem } from "@lib/data/buyback"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function PaginatedItemPreview({
  item,
}: {
  item: StoreBuybackItem
}) {
  const productMaxPrice = item.option?.reduce((max, opt) => {
    return opt.buy_price > max ? opt.buy_price : max
  }, 0)

  const productMinPrice = item.option?.reduce((min, opt) => {
    return opt.buy_price < min ? opt.buy_price : min
  }, Infinity)

  return (
    <LocalizedClientLink href={`/buyback/${item.handle}`} className="group">
      <div className="flex flex-1 gap-2 shadow-elevation-card-rest rounded-large overflow-hidden group-hover:shadow-elevation-card-hover transition-shadow ease-in-out duration-150">
        <div className="w-1/3 shrink-0">
          <Image
            src={item.image_url}
            alt={item.name}
            width={800}
            height={600}
            sizes="33vw"
            className="block h-auto w-full object-contain"
            draggable={false}
          />
        </div>
        <div className="flex flex-1 flex-col justify-between">
          <div className="flex flex-1 flex-col items-end pt-4 pr-4">
            <Text
              className="text-small-regular sm:text-large-regular text-ui-fg-subtle"
              data-testid="item-name"
            >
              {item.name}
            </Text>
            <Text
              className="text-ui-fg-subtle text-small-semi font-semibold sm:text-large-semi"
              data-testid="buy-price-range"
            >
              {productMinPrice}{" "}
              {productMinPrice !== productMaxPrice && `- ${productMaxPrice}`} zł
            </Text>
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}

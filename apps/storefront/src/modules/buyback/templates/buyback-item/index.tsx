import { notFound } from "next/navigation"
import { StoreBuybackItem } from "@lib/data/buyback"

import BuybackItemImage from "@modules/buyback/components/buyback-item-image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading, Text } from "@modules/common/components/ui"
import { ChevronLeft } from "@medusajs/icons"
import { formatPrice } from "@lib/util/money"

type BuybackItemTemplateProps = {
  item: StoreBuybackItem
}

const BuybackItemTemplate = ({ item }: BuybackItemTemplateProps) => {
  if (!item || !item.id) {
    return notFound()
  }

  return (
    <>
      <div
        className="content-container flex flex-col py-6 gap-4 small:gap-8"
        data-testid="product-container"
      >
        <div className="flex flex-col gap-y-2 small:gap-y-4">
          {item && (
            <LocalizedClientLink
              href={`/buyback`}
              className="text-sm small:text-medium text-ui-fg-muted hover:text-ui-fg-subtle"
            >
              <div className="flex flex-1 items-center justify-start">
                <ChevronLeft className="inline-block mr-1" />
                Skup
              </div>
            </LocalizedClientLink>
          )}
          <Heading
            level="h2"
            className="text-2xl small:text-3xl leading-10 text-ui-fg-base"
            data-testid="item-name"
          >
            {item.name}
          </Heading>
        </div>
        <div className="flex flex-col gap-4 justify-between small:flex-1 small:flex-row">
          <div className="min-w-0 small:flex-1">
            <BuybackItemImage imageUrl={item.image_url} />
          </div>

          <div className="flex min-w-0 flex-col small:flex-1 small:justify-between ">
            <div className="flex min-w-0 flex-col small:flex-1">
              <Text
                className="text-medium text-ui-fg-base whitespace-pre-line"
                data-testid="item-description"
              >
                {item.description}
              </Text>
            </div>
            <div className="flex min-w-0 flex-col small:flex-1 pt-4 small:pt-2">
              {item.option.length > 0 && (
                <section className="flex flex-col gap-4">
                  <h2 className="text-large-semi">
                    Opcje skupu - ceny poglądowe
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {item.option.map((option) => (
                      <li
                        key={option.id}
                        className="flex flex-col gap-1 rounded-large border border-ui-border-base p-4 shadow-elevation-card-rest transition-shadow duration-150 hover:shadow-elevation-card-hover"
                      >
                        <div className="flex flex-row items-center justify-between">
                          <h2 className="text-large-semi">{option.name}</h2>
                          <p className="text-base font-semibold text-ui-fg-base">
                            {formatPrice("", option.buy_price, "pln")}
                          </p>
                        </div>
                        <p className="text-small-regular text-ui-fg-subtle whitespace-pre-line">
                          {option.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col pt-8 items-start">
          <Text
            className="text-base font-semibold text-ui-fg-base whitespace-pre-line"
            data-testid="buyback-warning"
          >
            UWAGA: Po wysyłce do nas sprzęt zostaje przetestowany oraz
            wyceniony, po czym dzwonimy do ciebie z naszą ofertą. Jeśli zgadzasz
            się na nasze warunki sprzedaży, wykonujemy przelew jeszcze tego
            samego dnia. Jeśli nie - odsyłamy sprzęt do ciebie.
          </Text>
        </div>
      </div>
    </>
  )
}

export default BuybackItemTemplate

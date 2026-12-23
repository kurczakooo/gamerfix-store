"use client"

import Search from "@modules/common/icons/search"
import { FormEvent, useState } from "react"
import { Dialog } from "@headlessui/react"
import { HttpTypes } from "@medusajs/types"
import { listProducts } from "@lib/data/products"
import SearchResult from "./search-result"
import { ChevronLeft } from "@medusajs/icons"
import SkeletonSearchResultList from "@modules/skeletons/templates/skeleton-search-result-list"

const StoreWideSearchBar = ({ mobile }: { mobile?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [productList, setProductList] = useState<HttpTypes.StoreProduct[]>([])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setIsPending(true)
    setProductList([])

    const formData = new FormData(event.currentTarget)
    const query = formData.get("q")?.toString().trim() ?? ""

    const products = await listProducts({
      queryParams: {
        q: query,
        limit: 12,
      },
      countryCode: "pl",
    }).then(({ response }) => {
      return response.products
    })

    if (!products.length) {
      setProductList([])
    }

    setProductList(products)
    console.log(products)
    setIsPending(false)
  }

  return (
    <>
      <button
        type="button"
        disabled={isPending}
        onClick={() => setIsOpen(true)}
        className="inline-flex gap-2 items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-transparent hover:bg-gray-100 h-10"
      >
        <Search />
        {!mobile && "Szukaj"}
      </button>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-[75]"
      >
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

        <div className="fixed inset-0 flex items-start justify-center pt-20 px-4">
          <Dialog.Panel className="flex max-h-[calc(100dvh-6rem)] w-full max-w-4xl flex-col rounded-md bg-white px-5 pb-5 pt-3 shadow-xl">
            <div
              onClick={() => setIsOpen(false)}
              className="flex flex-1 items-center justify-end sm:justify-start pb-2 text-sm small:text-medium text-ui-fg-muted hover:text-ui-fg-subtle cursor-pointer"
            >
              <ChevronLeft className="inline-block mr-1" />
              Wróć
            </div>
            <form onSubmit={handleSubmit} className="relative shrink-0">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
                size={16}
              />
              <input
                className="flex h-10 w-full rounded-md border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
                type="search"
                name="q"
                placeholder="Szukaj produktów lub usług..."
                aria-label="Szukaj produktów lub usług"
                data-testid="buyback-search-input"
                maxLength={64}
                disabled={isPending}
                defaultValue=""
              />
            </form>

            {(isPending || productList.length > 0) && (
              <div className="mt-3 min-h-0 overflow-y-auto p-1">
                {isPending ? (
                  <SkeletonSearchResultList />
                ) : (
                  <ul className="flex flex-col gap-4">
                    {productList.map((product) => (
                      <li key={product.id}>
                        <SearchResult
                          product={product}
                          onResultClick={() => setIsOpen(false)}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  )
}

export default StoreWideSearchBar

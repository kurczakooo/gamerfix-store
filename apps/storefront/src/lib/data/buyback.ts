"use server"

import { sdk } from "@lib/config"
import { getAuthHeaders, getCacheOptions } from "./cookies"
import medusaError from "@lib/util/medusa-error"

export type StoreBuybackOption = {
  id: string
  name: string
  description: string
  buy_price: number
  active: boolean
}

export type StoreBuybackItem = {
  id: string
  name: string
  handle: string
  description: string
  image_url: string
  active: boolean
  option: StoreBuybackOption[]
}

export type StoreBuybackTicket = {
  name: string
  email: string
  phone: string | null
  itemName: string
  parcelNumber: string | null
  additionalInfo: string | null
}

export const createBuybackTicket = async (ticket: StoreBuybackTicket) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.client
    .fetch("/store/buyback/ticket", {
      method: "POST",
      headers,
      body: {
        name: ticket.name,
        email: ticket.email,
        phone: ticket.phone || null,
        item_name: ticket.itemName,
        parcel_number: ticket.parcelNumber || null,
        additional_info: ticket.additionalInfo || null,
      },
    })
    .then(() => "Buyback ticket created successfully")
    .catch(medusaError)
}

export const retrieveBuybackItem = async (
  handle: string
): Promise<StoreBuybackItem | null> => {
  return sdk.client.fetch<StoreBuybackItem | null>(
    `/store/buyback/${encodeURIComponent(handle)}`,
    {
      method: "GET",
      headers: await getAuthHeaders(),
      next: await getCacheOptions("buyback"),
      cache: "no-store",
    }
  )
}

type BuybackListQueryParams = {
  limit?: number
  q?: string
  fields?: string
}

type BuybackItemsResponse<T = StoreBuybackItem> = {
  buyback_items: T[]
  count: number
  limit: number
  offset: number
}

export const listBuybackItems = async <
  T extends Pick<StoreBuybackItem, "handle"> = StoreBuybackItem
>({
  pageParam = 1,
  queryParams,
}: {
  pageParam?: number
  queryParams?: BuybackListQueryParams
}): Promise<{
  response: { buyback_items: T[]; count: number }
  nextPage: number | null
  queryParams?: BuybackListQueryParams
}> => {
  const limit = Math.min(Math.max(Math.trunc(queryParams?.limit ?? 12), 1), 100)
  const page = Math.max(Math.trunc(pageParam), 1)
  const offset = (page - 1) * limit

  const response = await sdk.client.fetch<BuybackItemsResponse<T>>(
    "/store/buyback",
    {
      method: "GET",
      query: {
        limit,
        offset,
        ...(queryParams?.fields && { fields: queryParams.fields }),
      },
      headers: await getAuthHeaders(),
      next: await getCacheOptions("buyback"),
      cache: "no-store",
    }
  )

  return {
    response: {
      buyback_items: response.buyback_items,
      count: response.count,
    },
    nextPage: response.count > offset + limit ? page + 1 : null,
    queryParams,
  }
}

export const listBuybackItemsWithSearch = async ({
  pageParam = 1,
  queryParams,
}: {
  pageParam?: number
  queryParams?: BuybackListQueryParams
}): Promise<{
  response: { buyback_items: StoreBuybackItem[]; count: number }
  nextPage: number | null
  queryParams?: BuybackListQueryParams
}> => {
  const limit = Math.min(Math.max(Math.trunc(queryParams?.limit ?? 12), 1), 100)
  const page = Math.max(Math.trunc(pageParam), 1)
  const offset = (page - 1) * limit
  const search = queryParams?.q?.trim() ?? ""

  const response = await sdk.client.fetch<BuybackItemsResponse>(
    "/store/buyback/search",
    {
      method: "GET",
      query: { q: search, limit, offset },
      headers: await getAuthHeaders(),
      next: await getCacheOptions("buyback"),
      cache: "no-store",
    }
  )

  return {
    response: {
      buyback_items: response.buyback_items,
      count: response.count,
    },
    nextPage: response.count > offset + limit ? page + 1 : null,
    queryParams,
  }
}

/**
 * This will iterate over buyback pages to collect all items, used for sitemap creation
 */
export const listAllBuybackItems = async ({
  pageParam = 1,
  queryParams,
}: {
  pageParam?: number
  queryParams?: {
    fields?: string
    limit?: number
    [key: string]: unknown
  }
}) => {
  const allItems: Array<{ handle: string }> = []
  let nextPage: number | null = pageParam

  while (nextPage) {
    const result = await listBuybackItems<Pick<StoreBuybackItem, "handle">>({
      pageParam,
      queryParams,
    })

    allItems.push(...result.response.buyback_items)
    nextPage = result.nextPage
    pageParam = nextPage ?? 0
  }

  return allItems
}

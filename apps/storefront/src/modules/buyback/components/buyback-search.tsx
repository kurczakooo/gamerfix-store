"use client"

import Search from "@modules/common/icons/search"
import { FormEvent, useTransition } from "react"
import { usePathname, useRouter } from "next/navigation"

const BuybackSearch = ({ search }: { search?: string }) => {
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const query = formData.get("q")?.toString().trim() ?? ""
    const url = query ? `${pathname}?q=${encodeURIComponent(query)}` : pathname

    startTransition(() => {
      router.push(url)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
        size={16}
      />
      <input
        className="flex h-10 w-full rounded-md border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
        type="search"
        name="q"
        placeholder="Szukaj produktów..."
        aria-label="Szukaj produktów"
        data-testid="buyback-search-input"
        maxLength={64}
        disabled={isPending}
        defaultValue={search}
      />
    </form>
  )
}

export default BuybackSearch

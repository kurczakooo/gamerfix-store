import { Metadata } from "next"

import BuybackTemplate from "@modules/buyback/templates"

export const metadata: Metadata = {
  title: "Skup | Konsole, Pady, Gry, Akcesoria, Sprzęt | Gamer Fix",
  description:
    "Sprzedaj swoje konsole PlayStation, Xbox i Nintendo, kontrolery DualSense, DualShock, Xbox oraz Joy-Con. Skorzystaj z oferty odkupu gier, akcesoriów i sprzętu elektronicznego w Gamer Fix.",
}

type BuybackPageSearchParams = Record<string, string | string[] | undefined> & {
  page?: string
}

type Params = {
  searchParams: Promise<BuybackPageSearchParams>
  params: Promise<{
    countryCode: string
  }>
}

export default async function BuybackPage(props: Params) {
  const searchParams = await props.searchParams
  const { page, q } = searchParams
  const search = typeof q === "string" ? q : ""

  return <BuybackTemplate page={page} search={search} />
}

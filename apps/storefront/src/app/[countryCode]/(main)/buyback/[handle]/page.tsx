import type { Metadata } from "next"
import { retrieveBuybackItem } from "@lib/data/buyback"
import { notFound } from "next/navigation"
import BuybackItemTemplate from "@modules/buyback/templates/buyback-item"

type Props = {
  params: Promise<{ countryCode: string; handle: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const item = await retrieveBuybackItem(handle)

  if (!item) {
    notFound()
  }

  const title = `Skup | ${item.name} | Gamer Fix`
  const description = item.description || item.name

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: item.image_url ? [item.image_url] : [],
    },
  }
}

export default async function BuybackItemPage({ params }: Props) {
  const { handle } = await params
  const item = await retrieveBuybackItem(handle)

  if (!item) {
    notFound()
  }

  return <BuybackItemTemplate item={item} />
}

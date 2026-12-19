"use client"

import { notFound } from "next/navigation"
import { createBuybackTicket, StoreBuybackItem } from "@lib/data/buyback"

import BuybackItemImage from "@modules/buyback/components/buyback-item-image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading, Text } from "@modules/common/components/ui"
import { ChevronLeft } from "@medusajs/icons"
import { formatPrice } from "@lib/util/money"
import contactInfo from "../../../../../data/contact.json"
import BuybackTicketForm from "@modules/buyback/components/buyback-ticket-form"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import ErrorMessage from "@modules/checkout/components/error-message"
import { useState } from "react"

type BuybackItemTemplateProps = {
  item: StoreBuybackItem
}

const BuybackItemTemplate = ({ item }: BuybackItemTemplateProps) => {
  if (!item || !item.id) {
    return notFound()
  }

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    itemName: item.name,
    parcelNumber: "",
    additionalInfo: "",
  })

  const [message, setMessage] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setMessage(null)
    setSuccess(true)

    const result = await createBuybackTicket(formData)

    if (result) {
      setSuccess(true)

      setFormData({
        name: "",
        email: "",
        phone: "",
        itemName: item.name,
        parcelNumber: "",
        additionalInfo: "",
      })
    } else {
      setMessage("Nie udało się wysłać zapytania. Spróbuj ponownie.")
    }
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
                    {[...item.option]
                      .sort((a, b) => (b.buy_price || 0) - (a.buy_price || 0))
                      .map((option) => (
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
        <div className="flex flex-col medium:flex-row w-full gap-4">
          <div className="flex-1 flex-col medium:w-1/2 items-start rounded-large border border-ui-border-base p-4 shadow-elevation-card-rest transition-shadow duration-150 hover:shadow-elevation-card-hover">
            <form onSubmit={onSubmit}>
              <h2 className="text-large-semi mb-4">
                Formularz wysyłki sprzętu na sprzedaż (Wypełnij przed wysyłką)
              </h2>
              <BuybackTicketForm formData={formData} onChange={handleChange} />

              <SubmitButton
                className="mt-6"
                data-testid="submit-inquiry-button"
              >
                Wyślij zapytanie
              </SubmitButton>

              <ErrorMessage
                error={message}
                data-testid="inquiry-error-message"
              />
            </form>
          </div>
          <div className="flex-1 flex-col medium:w-1/2 gap-2">
            {success && (
              <div className="mt-4 rounded-md border border-green-200 bg-green-50 p-4 text-green-700">
                Dziękujemy! Informacje zostały wysłane. Wyślij sprzęt na jeden z
                adresów podanych poniżej, i oczekuj od nas kontaktu w sprawie
                wyceny.
              </div>
            )}
            <div>
              <h2 className="text-xl font-semibold text-ui-fg-base mb-2 mt-4">
                Dane adresowe do wysyłki sprzętu
              </h2>

              <div className=" text-base text-ui-fg-subtle leading-7">
                <p>{contactInfo.companyName}</p>
                <p>{contactInfo.addressLine1}</p>
                <p className="mb-2">{contactInfo.addressLine2},</p>
                <p className="mb-2">lub</p>
                <p>Paczkomata InPost o numerze PCI01M</p>
                <p>ul. Kieleckiej 34, 26-015 Pierzchnica</p>
                <p className="mt-4">{contactInfo.email}</p>
                <p>{contactInfo.phone}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col pt-4 items-start">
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

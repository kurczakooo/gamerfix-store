import Input from "@modules/common/components/input"
import Textarea from "@modules/common/components/text-area"
import React from "react"

type BuybackTicketFormData = {
  name: string
  email: string
  phone: string
  itemName: string
  parcelNumber: string
  additionalInfo: string
}

type BuybackTicketFormProps = {
  formData: BuybackTicketFormData
  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void
}

const BuybackTicketForm = ({ formData, onChange }: BuybackTicketFormProps) => {
  return (
    <div className="flex h-full flex-col gap-4">
      <Input
        label="Imię i nazwisko"
        name="name"
        autoComplete="given-name"
        value={formData.name}
        onChange={onChange}
        required
        data-testid="inquiry-name-input"
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="E-mail"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={onChange}
          required
          data-testid="inquiry-email-input"
        />

        <Input
          label="Numer telefonu"
          name="phone"
          autoComplete="tel"
          value={formData.phone}
          onChange={onChange}
          required
          data-testid="inquiry-phone-input"
        />
      </div>

      <Input
        label="Numer przesyłki"
        name="parcelNumber"
        value={formData.parcelNumber}
        onChange={onChange}
        data-testid="inquiry-parcel-number-input"
      />

      <div className="flex-1 min-h-0">
        <Textarea
          label="Dodatkowe informacje"
          name="additionalInfo"
          value={formData.additionalInfo}
          onChange={onChange}
          data-testid="inquiry-additional-info-input"
        />
      </div>
    </div>
  )
}

export default BuybackTicketForm

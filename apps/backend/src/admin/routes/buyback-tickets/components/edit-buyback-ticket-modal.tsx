import {
  Button,
  Checkbox,
  FocusModal,
  Input,
  Label,
  Text,
  Textarea,
} from "@medusajs/ui";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

export type BuybackTicketDetails = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  item_name: string;
  parcel_number: string | null;
  additional_info: string | null;
  admin_notes: string | null;
  offer: number | null;
  final_payment: number | null;
  closed: boolean;
  created_at: string;
};

type EditBuybackTicketModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticket: BuybackTicketDetails | null;
  onSave?: (ticket: Partial<BuybackTicketDetails>) => Promise<void>;
};

const EditBuybackTicketModal = ({
  open,
  onOpenChange,
  ticket,
  onSave,
}: EditBuybackTicketModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [itemName, setItemName] = useState("");
  const [parcelNumber, setParcelNumber] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [offer, setOffer] = useState("");
  const [payedToCustomer, setPayedToCustomer] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [closed, setClosed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!open || !ticket) {
      return;
    }

    setName(ticket.name);
    setEmail(ticket.email);
    setPhone(ticket.phone || "");
    setItemName(ticket.item_name);
    setParcelNumber(ticket.parcel_number || "");
    setAdditionalInfo(ticket.additional_info || "");
    setOffer(ticket.offer?.toString() || "");
    setPayedToCustomer(ticket.final_payment?.toString() || "");
    setAdminNotes(ticket.admin_notes || "");
    setClosed(ticket.closed);
  }, [open, ticket]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!ticket) {
      return;
    }

    setIsSaving(true);

    try {
      if (onSave) {
        await onSave({
          id: ticket.id,
          name,
          email,
          phone: phone || null,
          item_name: itemName,
          parcel_number: parcelNumber || null,
          additional_info: additionalInfo || null,
          offer: offer ? Number(offer) : null,
          final_payment: payedToCustomer ? Number(payedToCustomer) : null,
          admin_notes: adminNotes || null,
          closed,
        });
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <FocusModal open={open && ticket !== null} onOpenChange={onOpenChange}>
      <FocusModal.Content className="fixed inset-y-2 right-2 left-auto box-border flex max-h-none w-1/2 max-w-none flex-col overflow-hidden">
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <FocusModal.Header>
            <div className="-my-2 w-full">
              <Text weight="plus">Edit buyback ticket</Text>
            </div>
          </FocusModal.Header>

          <FocusModal.Body className="flex min-h-0 flex-1 overflow-y-auto p-0">
            {ticket && (
              <div className="flex w-full flex-col px-6 py-6">
                {/* Customer Information */}
                <section className="flex flex-col gap-4">
                  <Text weight="plus" className="text-sm">
                    Customer Information
                  </Text>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor="edit-ticket-name"
                        size="small"
                        weight="plus"
                      >
                        Name
                      </Label>
                      <Input
                        id="edit-ticket-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={512}
                      />
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor="edit-ticket-email"
                        size="small"
                        weight="plus"
                      >
                        Email
                      </Label>
                      <Input
                        id="edit-ticket-email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        maxLength={50}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor="edit-ticket-phone"
                        size="small"
                        weight="plus"
                      >
                        Phone
                      </Label>
                      <Input
                        id="edit-ticket-phone"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        maxLength={20}
                      />
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor="edit-ticket-parcel-number"
                        size="small"
                        weight="plus"
                      >
                        Parcel Number
                      </Label>
                      <Input
                        id="edit-ticket-parcel-number"
                        value={parcelNumber}
                        onChange={(event) =>
                          setParcelNumber(event.target.value)
                        }
                        maxLength={50}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Label
                      htmlFor="edit-ticket-item"
                      size="small"
                      weight="plus"
                    >
                      Item
                    </Label>
                    <Input
                      id="edit-ticket-item"
                      value={itemName}
                      onChange={(event) => setItemName(event.target.value)}
                      maxLength={96}
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Label
                      htmlFor="edit-ticket-additional-info"
                      size="small"
                      weight="plus"
                    >
                      Customer Additional Info
                    </Label>
                    <Textarea
                      id="edit-ticket-additional-info"
                      value={additionalInfo}
                      onChange={(event) =>
                        setAdditionalInfo(event.target.value)
                      }
                      maxLength={2048}
                      rows={6}
                    />
                  </div>
                </section>

                {/* Divider */}
                <div className="my-6 h-px bg-ui-border-base" />

                {/* Admin Information */}
                <section className="flex flex-col gap-4">
                  <Text weight="plus" className="text-sm">
                    Admin Information
                  </Text>

                  <div className="flex flex-col space-y-2">
                    <Label
                      htmlFor="edit-ticket-admin-notes"
                      size="small"
                      weight="plus"
                    >
                      Admin Notes
                    </Label>
                    <Textarea
                      id="edit-ticket-admin-notes"
                      value={adminNotes}
                      onChange={(event) => setAdminNotes(event.target.value)}
                      maxLength={4096}
                      rows={6}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-end">
                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor="edit-ticket-offer"
                        size="small"
                        weight="plus"
                      >
                        Our Offer
                      </Label>
                      <Input
                        id="edit-ticket-offer"
                        type="number"
                        value={offer}
                        onChange={(event) => setOffer(event.target.value)}
                        min="0"
                        step="0.01"
                        placeholder="0"
                      />
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor="edit-ticket-payed-to-customer"
                        size="small"
                        weight="plus"
                      >
                        Payed to Customer
                      </Label>
                      <Input
                        id="edit-ticket-payed-to-customer"
                        type="number"
                        value={payedToCustomer}
                        onChange={(event) =>
                          setPayedToCustomer(event.target.value)
                        }
                        min="0"
                        step="0.01"
                        placeholder="0"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="edit-ticket-closed"
                        checked={closed}
                        onCheckedChange={(checked) =>
                          setClosed(checked === true)
                        }
                      />
                      <Label htmlFor="edit-ticket-closed">Closed</Label>
                    </div>
                  </div>
                </section>
              </div>
            )}
          </FocusModal.Body>

          <FocusModal.Footer>
            <FocusModal.Close asChild>
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </FocusModal.Close>
            <Button
              type="submit"
              variant="primary"
              disabled={isSaving || !onSave}
            >
              Save
            </Button>
          </FocusModal.Footer>
        </form>
      </FocusModal.Content>
    </FocusModal>
  );
};

export default EditBuybackTicketModal;

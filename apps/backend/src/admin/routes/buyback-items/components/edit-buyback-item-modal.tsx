import { Button, FocusModal, Heading, Text } from "@medusajs/ui";

export type BuybackItemDetails = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  active: boolean;
  option: {
    id: string;
    name: string;
    description: string;
    buy_price: number;
    active: boolean;
  }[];
};

type EditBuybackItemModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: BuybackItemDetails | null;
};

const EditBuybackItemModal = ({
  open,
  onOpenChange,
  item,
}: EditBuybackItemModalProps) => (
  <FocusModal open={open && item !== null} onOpenChange={onOpenChange}>
    <FocusModal.Content className="fixed inset-2 box-border flex max-h-none w-auto max-w-none flex-col overflow-hidden">
      <FocusModal.Header>
        <div className="-my-2 w-full">
          <Heading level="h2">{item?.name ?? "Buyback item"}</Heading>
        </div>
      </FocusModal.Header>

      <FocusModal.Body className="min-h-0 flex-1 overflow-y-auto">
        {item && (
          <div className="mx-auto grid w-full max-w-3xl gap-6 py-6">
            <div className="flex items-start gap-4">
              <img
                src={item.image_url}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-md border border-ui-border-base object-cover"
              />
              <div className="grid gap-3">
                <div>
                  <Text size="small" className="text-ui-fg-subtle">
                    Status
                  </Text>
                  <Text>{item.active ? "Active" : "Draft"}</Text>
                </div>
                <div>
                  <Text size="small" className="text-ui-fg-subtle">
                    ID
                  </Text>
                  <Text>{item.id}</Text>
                </div>
              </div>
            </div>

            <div>
              <Text size="small" className="text-ui-fg-subtle">
                Description
              </Text>
              <Text>{item.description}</Text>
            </div>

            <section className="grid gap-3">
              <Heading level="h3">Options</Heading>
              {item.option.length ? (
                <div className="divide-y rounded-lg border border-ui-border-base">
                  {item.option.map((option) => (
                    <div key={option.id} className="grid gap-2 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <Text weight="plus">{option.name}</Text>
                        <Text>{option.buy_price} zł</Text>
                      </div>
                      <Text>{option.description}</Text>
                      <Text size="small" className="text-ui-fg-subtle">
                        {option.active ? "Active" : "Draft"}
                      </Text>
                    </div>
                  ))}
                </div>
              ) : (
                <Text className="text-ui-fg-subtle">No options</Text>
              )}
            </section>
          </div>
        )}
      </FocusModal.Body>

      <FocusModal.Footer>
        <FocusModal.Close asChild>
          <Button type="button" variant="secondary">
            Close
          </Button>
        </FocusModal.Close>
      </FocusModal.Footer>
    </FocusModal.Content>
  </FocusModal>
);

export default EditBuybackItemModal;

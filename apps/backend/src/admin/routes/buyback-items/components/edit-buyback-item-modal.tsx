import {
  Button,
  Checkbox,
  Drawer,
  FocusModal,
  Input,
  Label,
  Text,
  Textarea,
  clx,
  toast,
} from "@medusajs/ui";
import { ArrowDownTray } from "@medusajs/icons";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type PropsWithChildren,
} from "react";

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

export type BuybackItemOptionDraft = {
  id: string;
  buyback_item_id: string;
  name: string;
  description: string;
  buy_price: number;
  active: boolean;
};

type EditBuybackItemModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: BuybackItemDetails | null;
  onSave: (item: Omit<BuybackItemDetails, "option">) => Promise<void>;
  onCreateOption: (option: BuybackItemOptionDraft) => Promise<void>;
  onDeleteOption: (optionId: string) => Promise<void>;
};

const MAX_IMAGE_SIZE = 1_000_000;

const MedusaDrawer = Drawer as unknown as ComponentType<
  PropsWithChildren<{
    open: boolean;
    onOpenChange: (open: boolean) => void;
  }>
>;
const MedusaDrawerContent = Drawer.Content as unknown as ComponentType<
  PropsWithChildren<{ className?: string }>
>;

const readImageAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read the selected image."));
      }
    };
    reader.onerror = () =>
      reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });

const EditBuybackItemModal = ({
  open,
  onOpenChange,
  item,
  onSave,
  onCreateOption,
  onDeleteOption,
}: EditBuybackItemModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [active, setActive] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newOption, setNewOption] = useState<BuybackItemOptionDraft | null>(
    null,
  );
  const [isCreatingOption, setIsCreatingOption] = useState(false);
  const [deletingOptionId, setDeletingOptionId] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open || !item) {
      return;
    }

    setName(item.name);
    setDescription(item.description);
    setActive(item.active);
    setImageFile(null);
    setImagePreview("");
    setNewOption(null);
  }, [open, item]);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  const setSelectedImage = (file: File | undefined) => {
    if (!file) {
      return;
    }

    const supportedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/heic",
      "image/svg+xml",
    ];

    if (!supportedTypes.includes(file.type)) {
      toast.error("Please select a supported image file.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("The image must be smaller than 1 MB.");
      return;
    }

    setImageFile(file);
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedImage(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleImageDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
    setSelectedImage(event.dataTransfer.files[0]);
  };

  const handleAddOption = () => {
    if (!item || newOption) {
      return;
    }

    setNewOption({
      id: `new-${crypto.randomUUID()}`,
      buyback_item_id: item.id,
      name: "",
      description: "",
      buy_price: 0,
      active: true,
    });
  };

  const handleDeleteNewOption = () => setNewOption(null);

  const handleSaveNewOption = async () => {
    if (!newOption) {
      return;
    }

    if (
      !newOption.name.trim() ||
      !newOption.description.trim() ||
      !Number.isFinite(newOption.buy_price) ||
      newOption.buy_price < 0
    ) {
      toast.error("Name, description, and a valid buy price are required.");
      return;
    }

    setIsCreatingOption(true);

    try {
      await onCreateOption({
        ...newOption,
        name: newOption.name.trim(),
        description: newOption.description.trim(),
      });
      setNewOption(null);
      toast.success("Item option created");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not create option.",
      );
    } finally {
      setIsCreatingOption(false);
    }
  };

  const handleDeleteOption = async (optionId: string) => {
    setDeletingOptionId(optionId);

    try {
      await onDeleteOption(optionId);
      toast.success("Item option deleted");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not delete option.",
      );
    } finally {
      setDeletingOptionId(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!item || !name.trim() || !description.trim() || !item.image_url) {
      toast.error("Title, description, and image are required.");
      return;
    }

    setIsSaving(true);

    try {
      await onSave({
        id: item.id,
        name: name.trim(),
        description: description.trim(),
        image_url: imageFile
          ? await readImageAsDataUrl(imageFile)
          : item.image_url,
        active,
      });
      toast.success("Buyback item updated");
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update buyback item.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const hasImage = Boolean(imageFile || item?.image_url);

  return (
    <FocusModal open={open && item !== null} onOpenChange={onOpenChange}>
      <FocusModal.Content className="fixed inset-2 box-border flex max-h-none w-auto max-w-none flex-col overflow-hidden">
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <FocusModal.Header>
            <div className="-my-2 w-full">
              <Text weight="plus">Edit buyback item</Text>
            </div>
          </FocusModal.Header>

          <FocusModal.Body className="flex min-h-0 flex-1 overflow-hidden p-0">
            {item && (
              <div
                key={item.id}
                className="flex min-h-0 w-full flex-1 gap-6 px-6 py-6"
              >
                <section className="flex min-h-0 flex-1 flex-col gap-4">
                  <div className="flex flex-col space-y-2">
                    <Label
                      htmlFor="edit-buyback-item-name"
                      size="small"
                      weight="plus"
                    >
                      Title
                    </Label>
                    <Input
                      id="edit-buyback-item-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      maxLength={512}
                      placeholder="Winter jacket"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Label
                      htmlFor="edit-buyback-item-description"
                      size="small"
                      weight="plus"
                    >
                      Description
                    </Label>
                    <Textarea
                      id="edit-buyback-item-description"
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      required
                      maxLength={8192}
                      rows={12}
                      placeholder="A warm and cozy jacket"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Label size="small" weight="plus">
                      Media
                    </Label>
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      onDragOver={(event) => event.preventDefault()}
                      onDragEnter={(event) => {
                        event.preventDefault();
                        setIsDragOver(true);
                      }}
                      onDragLeave={(event) => {
                        if (
                          event.relatedTarget instanceof Node &&
                          event.currentTarget.contains(event.relatedTarget)
                        ) {
                          return;
                        }

                        setIsDragOver(false);
                      }}
                      onDrop={handleImageDrop}
                      className={clx(
                        "bg-ui-bg-component border-ui-border-strong transition-fg group flex w-full flex-col items-center gap-y-2 rounded-lg border border-dashed p-8",
                        "hover:border-ui-border-interactive focus:border-ui-border-interactive",
                        "focus:shadow-borders-focus outline-none focus:border-solid",
                        { "!border-ui-border-interactive": isDragOver },
                      )}
                    >
                      <span className="text-ui-fg-subtle flex items-center gap-x-2">
                        <ArrowDownTray />
                        <Text>Upload an image of the item, less than 1 MB</Text>
                      </span>
                      <Text
                        size="small"
                        leading="compact"
                        className="text-ui-fg-muted"
                      >
                        Drag and drop an image here or click to upload.
                      </Text>
                    </button>
                    <input
                      id="edit-buyback-item-image"
                      ref={imageInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/gif,image/webp,image/heic,image/svg+xml"
                      onChange={handleImageChange}
                      hidden
                    />
                    {hasImage && item && (
                      <div className="flex items-center gap-3 rounded-lg border border-ui-border-base p-3">
                        <img
                          src={imagePreview || item.image_url}
                          alt={imageFile?.name ?? item.name}
                          className="h-12 w-12 shrink-0 rounded-md object-cover"
                        />
                        <Text className="truncate">
                          {imageFile?.name ?? "Current image"}
                        </Text>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="edit-buyback-item-active"
                      checked={active}
                      onCheckedChange={(checked) => setActive(checked === true)}
                    />
                    <Label htmlFor="edit-buyback-item-active">Active</Label>
                  </div>
                </section>

                <section className="flex min-h-0 flex-1 flex-col gap-4">
                  <Text weight="plus">Item options</Text>
                  <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-2">
                    {item?.option.map((option) => (
                      <div
                        key={option.id}
                        className="grid gap-4 rounded-lg border border-ui-border-base p-4 md:grid-cols-2"
                      >
                        <div className="flex flex-col gap-2">
                          <Label htmlFor={`edit-option-name-${option.id}`}>
                            Name
                          </Label>
                          <Input
                            id={`edit-option-name-${option.id}`}
                            defaultValue={option.name}
                            disabled
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label
                            htmlFor={`edit-option-description-${option.id}`}
                          >
                            Description
                          </Label>
                          <Textarea
                            id={`edit-option-description-${option.id}`}
                            defaultValue={option.description}
                            rows={6}
                            disabled
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor={`edit-option-price-${option.id}`}>
                            Buy price
                          </Label>
                          <Input
                            id={`edit-option-price-${option.id}`}
                            type="number"
                            min="0"
                            step="0.01"
                            defaultValue={option.buy_price}
                            disabled
                          />
                        </div>
                        <div className="flex items-end justify-end">
                          {/* <div className="flex items-center gap-2">
                            <Checkbox
                              id={`edit-option-active-${option.id}`}
                              defaultChecked={option.active}
                              disabled
                            />
                            <Label htmlFor={`edit-option-active-${option.id}`}>
                              Active
                            </Label>
                          </div> */}
                          <Button
                            type="button"
                            variant="danger"
                            size="small"
                            disabled={deletingOptionId === option.id}
                            onClick={() => handleDeleteOption(option.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={newOption !== null}
                      onClick={handleAddOption}
                    >
                      Add option
                    </Button>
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
              disabled={
                !item ||
                !name.trim() ||
                !description.trim() ||
                !hasImage ||
                isSaving
              }
            >
              Save
            </Button>
          </FocusModal.Footer>
        </form>

        <MedusaDrawer
          open={newOption !== null}
          onOpenChange={(isOpen) => {
            if (!isOpen) {
              handleDeleteNewOption();
            }
          }}
        >
          <MedusaDrawerContent>
            <Drawer.Header>
              <Drawer.Title>New item option</Drawer.Title>
            </Drawer.Header>
            {newOption && (
              <>
                <Drawer.Body className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="new-option-name">Name</Label>
                    <Input
                      id="new-option-name"
                      autoFocus
                      value={newOption.name}
                      required
                      maxLength={512}
                      onChange={(event) =>
                        setNewOption({ ...newOption, name: event.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="new-option-description">Description</Label>
                    <Input
                      id="new-option-description"
                      value={newOption.description}
                      required
                      maxLength={8192}
                      onChange={(event) =>
                        setNewOption({
                          ...newOption,
                          description: event.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="new-option-buy-price">Buy price</Label>
                    <Input
                      id="new-option-buy-price"
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={newOption.buy_price}
                      onChange={(event) =>
                        setNewOption({
                          ...newOption,
                          buy_price: Number(event.target.value),
                        })
                      }
                      placeholder="0.00"
                    />
                  </div>
                  {/* <div className="flex items-center gap-3">
                    <Checkbox
                      id="new-option-active"
                      checked={newOption.active}
                      onCheckedChange={(checked) =>
                        setNewOption({
                          ...newOption,
                          active: checked === true,
                        })
                      }
                    />
                    <Label htmlFor="new-option-active">Active</Label>
                  </div> */}
                </Drawer.Body>
                <Drawer.Footer>
                  <Button
                    type="button"
                    variant="danger"
                    disabled={isCreatingOption}
                    onClick={handleDeleteNewOption}
                  >
                    Delete
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    disabled={
                      isCreatingOption ||
                      !newOption.name.trim() ||
                      !newOption.description.trim() ||
                      newOption.buy_price < 0
                    }
                    onClick={handleSaveNewOption}
                  >
                    Save
                  </Button>
                </Drawer.Footer>
              </>
            )}
          </MedusaDrawerContent>
        </MedusaDrawer>
      </FocusModal.Content>
    </FocusModal>
  );
};

export default EditBuybackItemModal;

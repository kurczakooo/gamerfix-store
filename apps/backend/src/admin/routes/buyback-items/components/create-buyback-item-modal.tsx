import {
  Button,
  Checkbox,
  FocusModal,
  Input,
  Label,
  ProgressTabs,
  Text,
  Textarea,
  clx,
  toast,
} from "@medusajs/ui";
import { ArrowDownTray, Plus } from "@medusajs/icons";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";

export type NewBuybackItem = {
  name: string;
  description: string;
  image_url: string;
  active: boolean;
  options: NewBuybackOption[];
};

export type NewBuybackOption = {
  name: string;
  description: string;
  buy_price: number;
  active: boolean;
};

type BuybackOptionDraft = {
  id: string;
  name: string;
  description: string;
  buy_price: string;
  active: boolean;
};

const createOptionDraft = (): BuybackOptionDraft => ({
  id: `${Date.now()}-${Math.random()}`,
  name: "",
  description: "",
  buy_price: "",
  active: true,
});

type CreateBuybackItemModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (item: NewBuybackItem) => Promise<void>;
};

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

const MAX_IMAGE_SIZE = 1_000_000;

const formatFileSize = (size: number) =>
  size < MAX_IMAGE_SIZE
    ? `${(size / 1_000).toFixed(1)} KB`
    : `${(size / MAX_IMAGE_SIZE).toFixed(2)} MB`;

const CreateBuybackItemModal = ({
  open,
  onOpenChange,
  onCreate,
}: CreateBuybackItemModalProps) => {
  const [activeTab, setActiveTab] = useState("buyback-item");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [active, setActive] = useState(true);
  const [options, setOptions] = useState<BuybackOptionDraft[]>([
    createOptionDraft(),
  ]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  useEffect(() => {
    if (open) {
      return;
    }

    setName("");
    setDescription("");
    setActive(true);
    setOptions([createOptionDraft()]);
    setImageFile(null);
    setActiveTab("buyback-item");
  }, [open]);

  const canContinue = Boolean(imageFile && name.trim() && description.trim());
  const areOptionsValid =
    options.length > 0 &&
    options.every(
      (option) =>
        option.name.trim() &&
        option.description.trim() &&
        option.buy_price.trim() !== "" &&
        Number.isFinite(Number(option.buy_price)) &&
        Number(option.buy_price) >= 0,
    );

  const updateOption = (
    id: string,
    updates: Partial<Omit<BuybackOptionDraft, "id">>,
  ) => {
    setOptions((currentOptions) =>
      currentOptions.map((option) =>
        option.id === id ? { ...option, ...updates } : option,
      ),
    );
  };

  const handleContinue = () => {
    if (!canContinue) {
      toast.error("Add an image, title, and description before continuing.");
      return;
    }

    setActiveTab("item-options");
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    setImageFile(event.target.files?.[0] ?? null);
    event.target.value = "";
  };

  const handleImageDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
    const file = event.dataTransfer.files[0];

    if (file && !file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }

    if (file) {
      setImageFile(file);
    }
  };

  const handleImageDragLeave = (event: DragEvent<HTMLButtonElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    setIsDragOver(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!imageFile || !name.trim() || !description.trim()) {
      setActiveTab("buyback-item");
      toast.error("Add an image, title, and description before continuing.");
      return;
    }

    if (!areOptionsValid) {
      setActiveTab("item-options");
      toast.error("Complete every item option before creating the item.");
      return;
    }

    try {
      const image_url = await readImageAsDataUrl(imageFile);
      await onCreate({
        name: name.trim(),
        description: description.trim(),
        image_url,
        active,
        options: options.map(({ name, description, buy_price, active }) => ({
          name: name.trim(),
          description: description.trim(),
          buy_price: Number(buy_price),
          active,
        })),
      });
      toast.success("Buyback item created");
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not create buyback item.",
      );
    }
  };

  return (
    <FocusModal open={open} onOpenChange={onOpenChange}>
      <FocusModal.Content className="fixed inset-2 box-border flex max-h-none w-auto max-w-none flex-col overflow-hidden">
        <ProgressTabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex min-h-0 flex-1 flex-col"
        >
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >
            <FocusModal.Header>
              <div className="-my-2 w-full border-l">
                <ProgressTabs.List className="flex w-full items-center justify-start">
                  <ProgressTabs.Trigger
                    value="buyback-item"
                    status={
                      activeTab === "buyback-item" ? "in-progress" : "completed"
                    }
                  >
                    Buyback item
                  </ProgressTabs.Trigger>
                  <ProgressTabs.Trigger
                    value="item-options"
                    status={
                      activeTab === "item-options"
                        ? "in-progress"
                        : "not-started"
                    }
                    disabled={!canContinue}
                  >
                    Item options
                  </ProgressTabs.Trigger>
                </ProgressTabs.List>
              </div>
            </FocusModal.Header>

            <FocusModal.Body className="min-h-0 flex-1 overflow-y-auto p-0">
              <ProgressTabs.Content
                value="buyback-item"
                className="mx-auto grid w-full max-w-3xl gap-6 px-6 py-8"
              >
                <div className="flex flex-col space-y-2">
                  <Label htmlFor="buyback-item-name" size="small" weight="plus">
                    Title
                  </Label>
                  <Input
                    id="buyback-item-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    maxLength={512}
                    placeholder="Winter jacket"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <Label
                    htmlFor="buyback-item-description"
                    size="small"
                    weight="plus"
                  >
                    Description
                  </Label>
                  <Textarea
                    id="buyback-item-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    required
                    maxLength={8192}
                    rows={6}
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
                    onDragLeave={handleImageDragLeave}
                    onDrop={handleImageDrop}
                    className={clx(
                      "bg-ui-bg-component border-ui-border-strong transition-fg group flex w-full flex-col items-center gap-y-2 rounded-lg border border-dashed p-8",
                      "hover:border-ui-border-interactive focus:border-ui-border-interactive",
                      "focus:shadow-borders-focus outline-none focus:border-solid",
                      {
                        "!border-ui-border-interactive": isDragOver,
                      },
                    )}
                  >
                    <span className="text-ui-fg-subtle flex items-center gap-x-2">
                      <ArrowDownTray />
                      <Text>
                        Upload an image of the item, make sure it's less than
                        1MB
                      </Text>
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
                    id="buyback-item-image"
                    ref={imageInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp,image/heic,image/svg+xml"
                    required
                    onChange={handleImageChange}
                    hidden
                  />
                  {imagePreview && imageFile && (
                    <div className="flex items-center gap-3 rounded-lg border border-ui-border-base p-3">
                      <img
                        src={imagePreview}
                        alt={imageFile.name}
                        className="h-12 w-12 shrink-0 rounded-md object-cover"
                      />
                      <div className="flex min-w-0 flex-col gap-1">
                        <Text className="truncate">{imageFile.name}</Text>
                        <Text
                          size="small"
                          className={
                            imageFile.size > MAX_IMAGE_SIZE
                              ? "text-ui-fg-error"
                              : "text-ui-fg-subtle"
                          }
                        >
                          {formatFileSize(imageFile.size)}
                        </Text>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox
                    id="buyback-item-active"
                    checked={active}
                    onCheckedChange={(checked) => setActive(checked === true)}
                  />
                  <Label htmlFor="buyback-item-active">Active</Label>
                </div>
              </ProgressTabs.Content>

              <ProgressTabs.Content
                value="item-options"
                className="mx-auto grid w-full max-w-3xl gap-6 px-6 py-8"
              >
                {options.map((option) => (
                  <div
                    key={option.id}
                    className="grid grid-cols-1 gap-4 border-b border-ui-border-base pb-6 md:grid-cols-2"
                  >
                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor={`buyback-option-name-${option.id}`}
                        size="small"
                        weight="plus"
                      >
                        Option name
                      </Label>
                      <Input
                        id={`buyback-option-name-${option.id}`}
                        value={option.name}
                        onChange={(event) =>
                          updateOption(option.id, { name: event.target.value })
                        }
                        required
                        maxLength={512}
                        placeholder="Small"
                      />
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Label
                        htmlFor={`buyback-option-price-${option.id}`}
                        size="small"
                        weight="plus"
                      >
                        Buyback price
                      </Label>
                      <Input
                        id={`buyback-option-price-${option.id}`}
                        type="number"
                        min="0"
                        step="0.01"
                        value={option.buy_price}
                        onChange={(event) =>
                          updateOption(option.id, {
                            buy_price: event.target.value,
                          })
                        }
                        required
                        placeholder="0.00"
                      />
                    </div>

                    <div className="flex flex-col space-y-2 md:col-span-2">
                      <Label
                        htmlFor={`buyback-option-description-${option.id}`}
                        size="small"
                        weight="plus"
                      >
                        Description
                      </Label>
                      <Textarea
                        id={`buyback-option-description-${option.id}`}
                        value={option.description}
                        onChange={(event) =>
                          updateOption(option.id, {
                            description: event.target.value,
                          })
                        }
                        required
                        maxLength={8192}
                        rows={3}
                        placeholder="Description of this option"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      {/* <Checkbox
                        id={`buyback-option-active-${option.id}`}
                        checked={option.active}
                        onCheckedChange={(checked) =>
                          updateOption(option.id, { active: checked === true })
                        }
                      />
                      <Label htmlFor={`buyback-option-active-${option.id}`}>
                        Active
                      </Label> */}
                    </div>

                    {options.length > 1 && (
                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="danger"
                          size="small"
                          onClick={() =>
                            setOptions((currentOptions) =>
                              currentOptions.filter(
                                (currentOption) =>
                                  currentOption.id !== option.id,
                              ),
                            )
                          }
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                ))}

                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      setOptions((currentOptions) => [
                        ...currentOptions,
                        createOptionDraft(),
                      ])
                    }
                  >
                    <Plus className="mr-2" />
                    Add option
                  </Button>
                </div>
              </ProgressTabs.Content>
            </FocusModal.Body>

            <FocusModal.Footer>
              <FocusModal.Close asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </FocusModal.Close>
              <Button
                type={activeTab === "buyback-item" ? "button" : "submit"}
                variant="primary"
                onClick={
                  activeTab === "buyback-item" ? handleContinue : undefined
                }
              >
                {activeTab === "buyback-item" ? "Continue" : "Create item"}
              </Button>
            </FocusModal.Footer>
          </form>
        </ProgressTabs>
      </FocusModal.Content>
    </FocusModal>
  );
};

export default CreateBuybackItemModal;

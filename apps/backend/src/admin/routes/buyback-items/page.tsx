import { defineRouteConfig } from "@medusajs/admin-sdk";
import {
  EllipsisHorizontal,
  PencilSquare,
  Shopping,
  Trash,
} from "@medusajs/icons";
import {
  Button,
  Container,
  Heading,
  createDataTableColumnHelper,
  DataTable,
  DataTablePaginationState,
  useDataTable,
  DropdownMenu,
  IconButton,
  Input,
  toast,
  Divider,
} from "@medusajs/ui";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { sdk } from "../../lib/sdk";
import CreateBuybackItemModal, {
  type NewBuybackItem,
} from "./components/create-buyback-item-modal";

type BuybackItem = NewBuybackItem & {
  id: string;
  min_buy_price: number;
  max_buy_price: number;
};

type BuybackItemsResponse = {
  items: BuybackItem[];
  count: number;
  limit: number;
  offset: number;
};

const mockBuybackItems: BuybackItem[] = Array.from(
  { length: 24 },
  (_, index) => ({
    id: `buyback-item-${index + 1}`,
    name: `Buyback item ${index + 1}`,
    description: `Example description for buyback item ${index + 1}.`,
    image_url:
      "https://zueytjilxyhrycvfxowr.supabase.co/storage/v1/object/public/gamerfix-files/1782845468-01KZK1KRJ7GG7FWKNNQK8VF0KW.webp",
    active: true,
    options: [],
    min_buy_price: 100,
    max_buy_price: 200,
  }),
);

type CreateBuybackItemResponse = {
  buyback_item: {
    id: string;
    image_url: string;
  };
};

const listBuybackItems = async ({
  items,
  limit,
  offset,
}: {
  items: BuybackItem[];
  limit: number;
  offset: number;
}): Promise<BuybackItemsResponse> => ({
  items: items.slice(offset, offset + limit),
  count: items.length,
  limit,
  offset,
});

const BuybackItems = () => {
  const columnHelper = createDataTableColumnHelper<BuybackItem>();
  const [items, setItems] = useState(mockBuybackItems);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const limit = 15;
  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  });

  const offset = useMemo(() => {
    return pagination.pageIndex * pagination.pageSize;
  }, [pagination.pageIndex, pagination.pageSize]);

  const { data, isLoading } = useQuery<BuybackItemsResponse>({
    queryFn: () =>
      listBuybackItems({
        items,
        limit: pagination.pageSize,
        offset,
      }),
    queryKey: ["buyback-items", items.length, pagination.pageSize, offset],
    refetchOnMount: "always",
  });

  const handleCreate = async (newItem: NewBuybackItem) => {
    const response = await sdk.client.fetch<CreateBuybackItemResponse>(
      "/admin/buyback",
      {
        method: "POST",
        body: newItem,
      },
    );

    setItems((currentItems) => [
      {
        ...newItem,
        ...response.buyback_item,
        min_buy_price: Math.min(
          ...newItem.options.map((option) => option.buy_price),
        ),
        max_buy_price: Math.max(
          ...newItem.options.map((option) => option.buy_price),
        ),
      },
      ...currentItems,
    ]);
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  };

  const columns = [
    columnHelper.display({
      id: "image",
      header: "Image",
      cell: ({ row }) => (
        <div className="flex items-center gap-3 py-2">
          <img
            src={row.original.image_url}
            alt={row.original.name}
            className="h-12 w-12 shrink-0 rounded object-cover"
          />
          <span className="font-medium">{row.original.name}</span>
        </div>
      ),
    }),
    columnHelper.accessor("description", {
      header: "Description",
      cell: ({ getValue }) => (
        <div className="max-w-[640px] py-2 text-wrap">{getValue()}</div>
      ),
    }),
    columnHelper.accessor("min_buy_price", {
      header: "Min Buy Price",
      cell: ({ getValue }) => <div className="py-2">{getValue() + " zł"}</div>,
    }),
    columnHelper.accessor("max_buy_price", {
      header: "Max Buy Price",
      cell: ({ getValue }) => <div className="py-2">{getValue() + " zł"}</div>,
    }),
    columnHelper.accessor("active", {
      header: "Status",
      cell: ({ getValue }) => (
        <div className="flex items-center gap-2 py-2">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-sm ${getValue() ? "bg-green-400" : "bg-gray-400"}`}
          />
          <span>{getValue() ? "Active" : "Draft"}</span>
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      cell: () => (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <IconButton variant="transparent">
                <EllipsisHorizontal />
              </IconButton>
            </DropdownMenu.Trigger>

            <DropdownMenu.Content align="center">
              <DropdownMenu.Item
                onClick={() =>
                  toast.info("Edit is not available for mock items yet.")
                }
              >
                <PencilSquare className="mr-2" />
                Edit
              </DropdownMenu.Item>
              <Divider />
              <DropdownMenu.Item
                className="text-ui-fg-error"
                onClick={() =>
                  toast.info("Delete is not available for mock items yet.")
                }
              >
                <Trash className="mr-2" />
                Delete
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </div>
      ),
    }),
  ];

  const table = useDataTable({
    columns,
    data: data?.items || [],
    getRowId: (row) => row.id,
    rowCount: data?.count || 0,
    isLoading,
    pagination: {
      state: pagination,
      onPaginationChange: setPagination,
    },
  });

  return (
    <Container className="divide-y p-0">
      <DataTable instance={table}>
        <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
          <Heading>Items we offer to buyback from customers</Heading>
          <Button
            type="button"
            variant="secondary"
            size="small"
            onClick={() => setIsCreateOpen(true)}
          >
            Create
          </Button>
        </DataTable.Toolbar>
        <Divider />
        <div className="flex justify-end px-6 py-4">
          <Input
            aria-label="Search buyback items"
            className="w-full md:w-72"
            placeholder="Search"
          />
        </div>
        <DataTable.Table />
        <DataTable.Pagination />
      </DataTable>
      <CreateBuybackItemModal
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreate}
      />
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Buyback Items",
  icon: Shopping,
});

export default BuybackItems;

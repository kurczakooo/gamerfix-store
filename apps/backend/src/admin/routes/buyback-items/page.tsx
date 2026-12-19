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
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { sdk } from "../../lib/sdk";
import CreateBuybackItemModal, {
  type NewBuybackItem,
} from "./components/create-buyback-item-modal";
import EditBuybackItemModal, {
  type BuybackItemDetails,
  type BuybackItemOptionDraft,
} from "./components/edit-buyback-item-modal";

type BuybackItem = BuybackItemDetails;
type BuybackItemOption = BuybackItem["option"][number];

type BuybackItemsResponse = {
  buyback_items: BuybackItem[];
  count: number;
  limit: number;
  offset: number;
};

const BuybackItems = () => {
  const columnHelper = createDataTableColumnHelper<BuybackItem>();
  const queryClient = useQueryClient();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BuybackItem | null>(null);
  const [search, setSearch] = useState("");

  const limit = 15;
  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  });

  const offset = useMemo(() => {
    return pagination.pageIndex * pagination.pageSize;
  }, [pagination.pageIndex, pagination.pageSize]);

  const { data, isLoading } = useQuery<BuybackItemsResponse>({
    queryFn: () => {
      const query = {
        limit: pagination.pageSize,
        offset,
      };

      return search.trim()
        ? sdk.client.fetch("/admin/buyback/buyback-item/search", {
            query: { ...query, q: search.trim() },
          })
        : sdk.client.fetch("/admin/buyback/buyback-item", { query });
    },
    queryKey: ["buyback-items", search.trim(), pagination.pageSize, offset],
    refetchOnMount: "always",
  });

  const handleCreate = async (newItem: NewBuybackItem) => {
    await sdk.client.fetch("/admin/buyback/buyback-item", {
      method: "POST",
      body: newItem,
    });

    setPagination((current) => ({ ...current, pageIndex: 0 }));
    await queryClient.invalidateQueries({ queryKey: ["buyback-items"] });
  };

  const handleUpdate = async (item: Omit<BuybackItem, "option">) => {
    await sdk.client.fetch(
      `/admin/buyback/buyback-item/${encodeURIComponent(item.id)}`,
      { method: "PATCH", body: item },
    );

    await queryClient.invalidateQueries({ queryKey: ["buyback-items"] });
  };

  const handleCreateOption = async (option: BuybackItemOptionDraft) => {
    const response = await sdk.client.fetch<{
      buyback_item_option: BuybackItemOption;
    }>("/admin/buyback/buyback-item-options", {
      method: "POST",
      body: option,
    });

    setSelectedItem((current) =>
      current?.id === option.buyback_item_id
        ? {
            ...current,
            option: [...current.option, response.buyback_item_option],
          }
        : current,
    );
    await queryClient.invalidateQueries({ queryKey: ["buyback-items"] });
  };

  const handleDeleteOption = async (optionId: string) => {
    await sdk.client.fetch(
      `/admin/buyback/buyback-item-options/${encodeURIComponent(optionId)}`,
      { method: "DELETE" },
    );

    setSelectedItem((current) =>
      current
        ? {
            ...current,
            option: current.option.filter((option) => option.id !== optionId),
          }
        : current,
    );
    await queryClient.invalidateQueries({ queryKey: ["buyback-items"] });
  };

  const handleDelete = async (item: BuybackItem) => {
    const confirmed = window.confirm(
      `Delete "${item.name}" and all its options? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await sdk.client.fetch(
        `/admin/buyback/buyback-item/${encodeURIComponent(item.id)}`,
        { method: "DELETE" },
      );

      toast.success("Buyback item deleted", {
        description: `${item.name} and its options were deleted.`,
      });

      if (data?.buyback_items.length === 1 && pagination.pageIndex > 0) {
        setPagination((current) => ({
          ...current,
          pageIndex: current.pageIndex - 1,
        }));
      }

      await queryClient.invalidateQueries({ queryKey: ["buyback-items"] });
    } catch (error) {
      toast.error("Failed to delete buyback item", {
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while deleting the item.",
      });
    }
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
        <div className="max-w-[640px] py-2 text-wrap">
          {getValue().slice(0, 100)}
          {getValue().length > 100 ? "..." : ""}
        </div>
      ),
    }),
    columnHelper.display({
      id: "min_buy_price",
      header: "Min Buy Price",
      cell: ({ row }) => {
        const prices = row.original.option.map((option) => option.buy_price);
        const minPrice = Math.min(...prices);

        return (
          <div className="py-2">{prices.length ? `${minPrice} zł` : "—"}</div>
        );
      },
    }),
    columnHelper.display({
      id: "max_buy_price",
      header: "Max Buy Price",
      cell: ({ row }) => {
        const prices = row.original.option.map((option) => option.buy_price);
        const maxPrice = Math.max(...prices);

        return (
          <div className="py-2">{prices.length ? `${maxPrice} zł` : "—"}</div>
        );
      },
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
      cell: ({ row }) => (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <IconButton variant="transparent">
                <EllipsisHorizontal />
              </IconButton>
            </DropdownMenu.Trigger>

            <DropdownMenu.Content align="center">
              <DropdownMenu.Item
                onClick={() => {
                  setSelectedItem(row.original);
                  setIsEditOpen(true);
                }}
              >
                <PencilSquare className="mr-2" />
                Edit
              </DropdownMenu.Item>
              <Divider />
              <DropdownMenu.Item
                className="text-ui-fg-error"
                onClick={() => handleDelete(row.original)}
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
    data: data?.buyback_items || [],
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
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPagination((current) => ({ ...current, pageIndex: 0 }));
            }}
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
      <EditBuybackItemModal
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        item={selectedItem}
        onSave={handleUpdate}
        onCreateOption={handleCreateOption}
        onDeleteOption={handleDeleteOption}
      />
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Buyback Items",
  icon: Shopping,
});

export default BuybackItems;

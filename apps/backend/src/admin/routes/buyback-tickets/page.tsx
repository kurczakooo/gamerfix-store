import { defineRouteConfig } from "@medusajs/admin-sdk";
import { EllipsisHorizontal, Receipt, Trash } from "@medusajs/icons";
import {
  Container,
  Heading,
  createDataTableColumnHelper,
  DataTable,
  DataTablePaginationState,
  useDataTable,
  DropdownMenu,
  IconButton,
  toast,
  Checkbox,
} from "@medusajs/ui";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { sdk } from "../../lib/sdk";
import { useMemo, useState } from "react";

type BuybackTicket = {
  id: string;
  handled: boolean;
  name: string;
  email: string;
  phone: string;
  item_name: string;
  parcel_number: string | null;
  additional_info: string | null;
  admin_notes: string | null;
  offer: number | null;
  final_payment: number | null;
  closed: boolean;
  created_at: string;
};

type BuybackTicketResponse = {
  buyback_tickets: BuybackTicket[];
  count: number;
  limit: number;
  offset: number;
};

const BuybackTickets = () => {
  const columnHelper = createDataTableColumnHelper<BuybackTicket>();
  const queryClient = useQueryClient();

  const limit = 15;
  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  });

  const offset = useMemo(() => {
    return pagination.pageIndex * limit;
  }, [pagination]);

  const { data, isLoading } = useQuery<BuybackTicketResponse>({
    queryFn: () =>
      sdk.client.fetch(`/admin/buyback/buyback-tickets`, {
        query: {
          limit,
          offset,
        },
      }),
    queryKey: ["buyback-tickets", limit, offset],
    refetchOnMount: "always",
  });

  // const handleDelete = async (
  //   id: string,
  //   queryClient: ReturnType<typeof useQueryClient>,
  // ) => {
  //   try {
  //     await sdk.client.fetch(`/admin/inquiries/${id}`, {
  //       method: "DELETE",
  //     });

  //     toast.success("Inquiry deleted", {
  //       description: "The inquiry has been successfully removed.",
  //     });

  //     queryClient.invalidateQueries({
  //       queryKey: ["inquiries"],
  //     });
  //   } catch (error) {
  //     toast.error("Failed to delete inquiry", {
  //       description: "Something went wrong while deleting the inquiry.",
  //     });
  //   }
  // };

  // const handleHandledChange = async (id: string, handled: boolean) => {
  //   await sdk.client.fetch(`/admin/inquiries/${id}`, {
  //     method: "PATCH",
  //     body: {
  //       handled,
  //     },
  //   });

  //   queryClient.invalidateQueries({
  //     queryKey: ["inquiries"],
  //   });
  // };

  const columns = [
    columnHelper.accessor("created_at", {
      header: "Date",
      cell: ({ getValue }) => {
        return new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }).format(new Date(getValue()));
      },
    }),
    columnHelper.accessor("name", {
      header: "Clients name",
    }),
    columnHelper.accessor("phone", {
      header: "Phone",
    }),
    columnHelper.accessor("email", {
      header: "Email",
    }),
    columnHelper.accessor("item_name", {
      header: "Item",
    }),
    columnHelper.accessor("offer", {
      header: "Our offer",
    }),
    columnHelper.accessor("final_payment", {
      header: "Payed to the customer",
    }),
    columnHelper.accessor("closed", {
      header: "Closed",
      cell: ({ row, getValue }) => (
        <Checkbox
          checked={getValue()}
          // onCheckedChange={checked => handleHandledChange(row.original.id, !!checked)}
        />
      ),
    }),
    // columnHelper.display({
    //   id: "actions",
    //   cell: ({ row }) => (
    //     <DropdownMenu>
    //       <DropdownMenu.Trigger asChild>
    //         <IconButton variant="transparent">
    //           <EllipsisHorizontal />
    //         </IconButton>
    //       </DropdownMenu.Trigger>

    //       <DropdownMenu.Content align="center">
    //         <DropdownMenu.Item
    //           className="text-ui-fg-error"
    //           onClick={() => handleDelete(row.original.id, queryClient)}
    //         >
    //           <Trash className="mr-2" />
    //           Delete
    //         </DropdownMenu.Item>
    //       </DropdownMenu.Content>
    //     </DropdownMenu>
    //   ),
    // }),
  ];

  const table = useDataTable({
    columns,
    data: data?.buyback_tickets || [],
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
          <Heading>Buyback tickets from buyback item form</Heading>
        </DataTable.Toolbar>
        <DataTable.Table />
        <DataTable.Pagination />
      </DataTable>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Buyback tickets",
  icon: Receipt,
});

export default BuybackTickets;

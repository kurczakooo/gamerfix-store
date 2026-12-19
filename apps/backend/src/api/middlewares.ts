import {
  defineMiddlewares,
  validateAndTransformQuery,
  validateAndTransformBody,
} from "@medusajs/framework/http";
import { createFindParams } from "@medusajs/medusa/api/utils/validators";

import {
  PostCreateInquiry,
  PatchHandledInquiry,
} from "../api/admin/inquiries/validators";
import { PatchTodo, PostCreateTodo } from "../api/admin/todo/validators";
import { PatchNotes, PostCreateNotes } from "../api/admin/notes/validators";
import {
  PatchBuybackItem,
  PostCreateBuybackItem,
} from "./admin/buyback/buyback-item/validators";
import { PostCreateBuybackItemOption } from "./admin/buyback/buyback-item-options/validators";
import {
  PatchClosedBuybackTicket,
  PostCreateBuybackTicket,
  PatchBuybackTicket,
} from "./admin/buyback/buyback-tickets/validators";
import { PostAddFeeToCartBody } from "./store/cart-fee/validators";
import { PostCustomerRegistration } from "./auth/validators";

export const GetInquiriesSchema = createFindParams();
export const GetTodosSchema = createFindParams();
export const GetBuybackItemsSchema = createFindParams();
export const GetBuybackTicketsSchema = createFindParams();

export default defineMiddlewares({
  routes: [
    {
      matcher: "/auth/customer/emailpass/register",
      method: "POST",
      middlewares: [validateAndTransformBody(PostCustomerRegistration)],
    },

    // CART FEE
    {
      matcher: "/store/cart-fee",
      method: "POST",
      middlewares: [validateAndTransformBody(PostAddFeeToCartBody)],
    },

    // INQUIRIES

    {
      matcher: "/store/inquiries",
      method: "POST",
      middlewares: [validateAndTransformBody(PostCreateInquiry)],
    },
    {
      matcher: "/admin/inquiries",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(GetInquiriesSchema, {
          defaults: [
            "id",
            "handled",
            "name",
            "email",
            "phone",
            "subject",
            "content",
            "created_at",
          ],
          isList: true,
        }),
      ],
    },
    {
      matcher: "/admin/inquiries/:id",
      method: "DELETE",
      middlewares: [],
    },
    {
      matcher: "/admin/inquiries/:id",
      method: "PATCH",
      middlewares: [validateAndTransformBody(PatchHandledInquiry)],
    },

    // TODO

    {
      matcher: "/admin/todo",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(GetTodosSchema, {
          defaults: [
            "id",
            "content",
            "important",
            "done",
            "deleted",
            "created_at",
            "updated_at",
            "deleted_at",
          ],
          isList: true,
        }),
      ],
    },
    {
      matcher: "/admin/todo",
      method: "POST",
      middlewares: [validateAndTransformBody(PostCreateTodo)],
    },
    {
      matcher: "/admin/todo/:id",
      method: "DELETE",
      middlewares: [],
    },
    {
      matcher: "/admin/todo/:id",
      method: "PATCH",
      middlewares: [validateAndTransformBody(PatchTodo)],
    },

    // NOTES

    {
      matcher: "/admin/notes",
      method: "POST",
      middlewares: [validateAndTransformBody(PostCreateNotes)],
    },
    {
      matcher: "/admin/notes/:id",
      method: "PATCH",
      middlewares: [validateAndTransformBody(PatchNotes)],
    },

    // BUYBACK

    {
      matcher: "/admin/buyback/buyback-item",
      method: "POST",
      bodyParser: { sizeLimit: "42mb" },
      middlewares: [validateAndTransformBody(PostCreateBuybackItem)],
    },
    {
      matcher: "/admin/buyback/buyback-item/:id",
      method: "DELETE",
      middlewares: [],
    },
    {
      matcher: "/admin/buyback/buyback-item/:id",
      method: "PATCH",
      bodyParser: { sizeLimit: "42mb" },
      middlewares: [validateAndTransformBody(PatchBuybackItem)],
    },
    {
      matcher: "/admin/buyback/buyback-item-options",
      method: "POST",
      middlewares: [validateAndTransformBody(PostCreateBuybackItemOption)],
    },
    {
      matcher: "/admin/buyback/buyback-item-options/:id",
      method: "DELETE",
      middlewares: [],
    },
    {
      matcher: "/admin/buyback/buyback-item",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(GetBuybackItemsSchema, {
          defaults: [
            "id",
            "name",
            "handle",
            "description",
            "image_url",
            "active",
            "created_at",
            "updated_at",
            "option.*",
          ],
          isList: true,
        }),
      ],
    },
    {
      matcher: "/admin/buyback/buyback-item/search",
      method: "GET",
      middlewares: [],
    },
    {
      matcher: "/admin/buyback/buyback-tickets",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(GetBuybackTicketsSchema, {
          defaults: [
            "id",
            "name",
            "email",
            "phone",
            "item_name",
            "parcel_number",
            "additional_info",
            "admin_notes",
            "offer",
            "final_payment",
            "closed",
            "created_at",
          ],
          isList: true,
        }),
      ],
    },
    {
      matcher: "/admin/buyback/buyback-tickets/:id",
      method: "DELETE",
      middlewares: [],
    },
    {
      matcher: "/admin/buyback/buyback-tickets/:id",
      method: "PATCH",
      middlewares: [validateAndTransformBody(PatchClosedBuybackTicket)],
    },
    {
      matcher: "/admin/buyback/buyback-tickets/:id/edit",
      method: "PATCH",
      middlewares: [validateAndTransformBody(PatchBuybackTicket)],
    },
    {
      matcher: "/store/buyback",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(GetBuybackItemsSchema, {
          defaults: [
            "id",
            "name",
            "handle",
            "description",
            "image_url",
            "active",
            "created_at",
            "updated_at",
            "option.*",
          ],
          isList: true,
        }),
      ],
    },
    {
      matcher: "/store/buyback/search",
      method: "GET",
      middlewares: [],
    },
    {
      matcher: "/store/buyback/:handle",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(GetBuybackItemsSchema, {
          defaults: [
            "id",
            "name",
            "handle",
            "description",
            "image_url",
            "active",
            "option.*",
          ],
          isList: false,
        }),
      ],
    },
    {
      matcher: "/store/buyback/ticket",
      method: "POST",
      middlewares: [validateAndTransformBody(PostCreateBuybackTicket)],
    },
  ],
});

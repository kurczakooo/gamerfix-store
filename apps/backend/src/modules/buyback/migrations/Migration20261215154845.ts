import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261215154845 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "buyback_ticket" ("id" text not null, "name" text not null, "email" text not null, "phone" text null, "item_name" text not null, "parcel_number" text null, "additional_info" text null, "admin_notes" text null, "offer" integer not null, "final_payment" integer null, "closed" boolean not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "buyback_ticket_pkey" primary key ("id"), constraint limit_name_length check (LENGTH(name) <= 512), constraint limit_email_length check (LENGTH(email) <= 50), constraint limit_phone_length check (LENGTH(phone) <= 20), constraint limit_item_name_length check (LENGTH(item_name) <= 96), constraint limit_parcel_number_length check (LENGTH(parcel_number) <= 50), constraint limit_additional_info_length check (LENGTH(additional_info) <= 2048), constraint limit_admin_notes_length check (LENGTH(admin_notes) <= 4096));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_buyback_ticket_deleted_at" ON "buyback_ticket" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "buyback_item" alter column "handle" drop default;`);
    this.addSql(`alter table if exists "buyback_item" alter column "handle" type text using ("handle"::text);`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "buyback_ticket" cascade;`);

    this.addSql(`alter table if exists "buyback_item" alter column "handle" type text using ("handle"::text);`);
    this.addSql(`alter table if exists "buyback_item" alter column "handle" set default 'test';`);
  }

}

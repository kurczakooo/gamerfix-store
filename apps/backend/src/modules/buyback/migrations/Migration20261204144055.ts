import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261204144055 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "buyback_item" ("id" text not null, "name" text not null, "description" text not null, "image_url" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "buyback_item_pkey" primary key ("id"), constraint limit_name_length check (LENGTH(name) <= 512), constraint limit_description_length check (LENGTH(description) <= 8192), constraint limit_image_url_length check (LENGTH(image_url) <= 2048));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_buyback_item_deleted_at" ON "buyback_item" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "buyback_item_options" ("id" text not null, "name" text not null, "description" text not null, "buy_price" integer not null, "buyback_item_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "buyback_item_options_pkey" primary key ("id"), constraint limit_name_length check (LENGTH(name) <= 512), constraint limit_description_length check (LENGTH(description) <= 8192), constraint limit_buy_price check (buy_price >= 0));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_buyback_item_options_buyback_item_id" ON "buyback_item_options" ("buyback_item_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_buyback_item_options_deleted_at" ON "buyback_item_options" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "buyback_item_options" add constraint "buyback_item_options_buyback_item_id_foreign" foreign key ("buyback_item_id") references "buyback_item" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item_options" drop constraint if exists "buyback_item_options_buyback_item_id_foreign";`);

    this.addSql(`drop table if exists "buyback_item" cascade;`);

    this.addSql(`drop table if exists "buyback_item_options" cascade;`);
  }

}

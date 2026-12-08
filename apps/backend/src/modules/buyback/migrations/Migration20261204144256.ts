import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261204144256 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item" add column if not exists "active" boolean not null default true;`);

    this.addSql(`alter table if exists "buyback_item_options" add column if not exists "active" boolean not null default true;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item" drop column if exists "active";`);

    this.addSql(`alter table if exists "buyback_item_options" drop column if exists "active";`);
  }

}

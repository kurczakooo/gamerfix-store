import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261215155832 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "buyback_ticket" alter column "offer" type integer using ("offer"::integer);`);
    this.addSql(`alter table if exists "buyback_ticket" alter column "offer" drop not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "buyback_ticket" alter column "offer" type integer using ("offer"::integer);`);
    this.addSql(`alter table if exists "buyback_ticket" alter column "offer" set not null;`);
  }

}

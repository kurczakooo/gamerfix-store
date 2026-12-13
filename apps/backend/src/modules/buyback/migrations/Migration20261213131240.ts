import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261213131240 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item" add column if not exists "handle" text;`);
    this.addSql(`update "buyback_item" set "handle" = coalesce(nullif(trim(both '-' from regexp_replace(lower("name"), '[^a-z0-9]+', '-', 'g')), ''), 'item') || '-' || "id" where "handle" is null or "handle" = '';`);
    this.addSql(`alter table if exists "buyback_item" alter column "handle" set not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item" drop column if exists "handle";`);
  }

}

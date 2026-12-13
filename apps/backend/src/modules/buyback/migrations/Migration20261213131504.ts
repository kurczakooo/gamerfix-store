import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261213131504 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item" alter column "handle" type text using ("handle"::text);`);
    this.addSql(`alter table if exists "buyback_item" alter column "handle" drop default;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "buyback_item" alter column "handle" drop default;`);
    this.addSql(`alter table if exists "buyback_item" alter column "handle" type text using ("handle"::text);`);
  }

}

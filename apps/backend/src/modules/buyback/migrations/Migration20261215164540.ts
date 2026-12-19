import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261215164540 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "buyback_ticket" alter column "closed" type boolean using ("closed"::boolean);`);
    this.addSql(`alter table if exists "buyback_ticket" alter column "closed" set default false;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "buyback_ticket" alter column "closed" drop default;`);
    this.addSql(`alter table if exists "buyback_ticket" alter column "closed" type boolean using ("closed"::boolean);`);
  }

}

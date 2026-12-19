import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_invoices_items_mwst" AS ENUM('19', '7', '0');
  ALTER TABLE "invoices_items" ADD COLUMN "mwst" "enum_invoices_items_mwst";
  ALTER TABLE "invoices" DROP COLUMN "mwst";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "invoices" ADD COLUMN "mwst" numeric;
  ALTER TABLE "invoices_items" DROP COLUMN "mwst";
  DROP TYPE "public"."enum_invoices_items_mwst";`)
}

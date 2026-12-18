import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "invoice_settings" ALTER COLUMN "absender" SET DEFAULT 'Meike Schumann
  Heilpraktikerin für Psychotherapie
  Knibbeshof 7
  30900 Wedemark';`)
  // saved invoice data too, not just the default
  await db.execute(sql`UPDATE "invoice_settings" SET "absender" = replace("absender", 'Heilpraktiker*in', 'Heilpraktikerin');`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "invoice_settings" ALTER COLUMN "absender" SET DEFAULT 'Meike Schumann
  Heilpraktiker*in für Psychotherapie
  Knibbeshof 7
  30900 Wedemark';`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "termin_buchen" ADD COLUMN "picker_booked" varchar DEFAULT 'belegt';
  ALTER TABLE "_termin_buchen_v" ADD COLUMN "version_picker_booked" varchar DEFAULT 'belegt';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "termin_buchen" DROP COLUMN "picker_booked";
  ALTER TABLE "_termin_buchen_v" DROP COLUMN "version_picker_booked";`)
}

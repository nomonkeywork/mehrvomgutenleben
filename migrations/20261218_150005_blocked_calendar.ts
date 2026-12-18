import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "termine" ADD COLUMN "blocked_calendar" varchar DEFAULT '';
  ALTER TABLE "_termine_v" ADD COLUMN "version_blocked_calendar" varchar DEFAULT '';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "termine" DROP COLUMN "blocked_calendar";
  ALTER TABLE "_termine_v" DROP COLUMN "version_blocked_calendar";`)
}

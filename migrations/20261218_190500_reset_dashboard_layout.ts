import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// New start page (one list per menu group): forget dashboard layouts saved for the old card grid, so everyone gets
// the new default. Only the arrangement is lost; users can rearrange again with "Dashboard bearbeiten".
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`DELETE FROM "payload_preferences" WHERE "key" = 'dashboard-layout';`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // nothing to restore
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "startseite" ALTER COLUMN "hero_headline" SET DEFAULT '„Zu sensibel, zu viel, zu bunt, zu anders“';
  ALTER TABLE "_startseite_v" ALTER COLUMN "version_hero_headline" SET DEFAULT '„Zu sensibel, zu viel, zu bunt, zu anders“';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "startseite" ALTER COLUMN "hero_headline" SET DEFAULT '„Zu sensibel, zu viel, zu bunt, zu anders"';
  ALTER TABLE "_startseite_v" ALTER COLUMN "version_hero_headline" SET DEFAULT '„Zu sensibel, zu viel, zu bunt, zu anders"';`)
}

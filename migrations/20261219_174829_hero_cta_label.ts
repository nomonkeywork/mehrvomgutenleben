import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "startseite" ALTER COLUMN "hero_cta_label" SET DEFAULT 'Kostenloses Kennenlerngespräch (10 min)';
  ALTER TABLE "startseite" ALTER COLUMN "cta_band_note" SET DEFAULT '';
  ALTER TABLE "_startseite_v" ALTER COLUMN "version_hero_cta_label" SET DEFAULT 'Kostenloses Kennenlerngespräch (10 min)';
  ALTER TABLE "_startseite_v" ALTER COLUMN "version_cta_band_note" SET DEFAULT '';
  ALTER TABLE "website" ALTER COLUMN "site_cta_note" SET DEFAULT '';
  ALTER TABLE "_website_v" ALTER COLUMN "version_site_cta_note" SET DEFAULT '';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "startseite" ALTER COLUMN "hero_cta_label" SET DEFAULT 'Kostenloses Kennenlerngespräch';
  ALTER TABLE "startseite" ALTER COLUMN "cta_band_note" SET DEFAULT '*10 minütiges, kostenloses Erstgespräch';
  ALTER TABLE "_startseite_v" ALTER COLUMN "version_hero_cta_label" SET DEFAULT 'Kostenloses Kennenlerngespräch';
  ALTER TABLE "_startseite_v" ALTER COLUMN "version_cta_band_note" SET DEFAULT '*10 minütiges, kostenloses Erstgespräch';
  ALTER TABLE "website" ALTER COLUMN "site_cta_note" SET DEFAULT '*10 minütiges, kostenloses Erstgespräch';
  ALTER TABLE "_website_v" ALTER COLUMN "version_site_cta_note" SET DEFAULT '*10 minütiges, kostenloses Erstgespräch';`)
}

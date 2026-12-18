import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { impressum } from '../lib/content/legal'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "rechtliches_impressum_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "_rechtliches_v_version_impressum_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "rechtliches_impressum" ADD COLUMN "title" varchar;
  ALTER TABLE "_rechtliches_v_version_impressum" ADD COLUMN "title" varchar;
  ALTER TABLE "rechtliches_impressum_lines" ADD CONSTRAINT "rechtliches_impressum_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rechtliches_impressum"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rechtliches_v_version_impressum_lines" ADD CONSTRAINT "_rechtliches_v_version_impressum_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rechtliches_v_version_impressum"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "rechtliches_impressum_lines_order_idx" ON "rechtliches_impressum_lines" USING btree ("_order");
  CREATE INDEX "rechtliches_impressum_lines_parent_id_idx" ON "rechtliches_impressum_lines" USING btree ("_parent_id");
  CREATE INDEX "_rechtliches_v_version_impressum_lines_order_idx" ON "_rechtliches_v_version_impressum_lines" USING btree ("_order");
  CREATE INDEX "_rechtliches_v_version_impressum_lines_parent_id_idx" ON "_rechtliches_v_version_impressum_lines" USING btree ("_parent_id");
  ALTER TABLE "rechtliches_impressum" DROP COLUMN "value";
  ALTER TABLE "_rechtliches_v_version_impressum" DROP COLUMN "value";`)
  // The old one-line-per-row Impressum (identical to the defaults in production) has no titles now: fill in the sections.
  // Only if the page was saved before; otherwise the site already falls back to the defaults.
  const [row] = (await db.execute(sql`SELECT count(*)::int AS n FROM "rechtliches"`)).rows as { n: number }[]
  if (row?.n) {
    await db.execute(sql`DELETE FROM "rechtliches_impressum"`)
    await payload.updateGlobal({
      slug: 'rechtliches',
      data: { _status: 'published', impressum: impressum.map((s) => ({ title: s.title, lines: s.lines.map((value) => ({ value })) })) } as never,
      req,
    })
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "rechtliches_impressum_lines" CASCADE;
  DROP TABLE "_rechtliches_v_version_impressum_lines" CASCADE;
  ALTER TABLE "rechtliches_impressum" ADD COLUMN "value" varchar;
  ALTER TABLE "_rechtliches_v_version_impressum" ADD COLUMN "value" varchar;
  ALTER TABLE "rechtliches_impressum" DROP COLUMN "title";
  ALTER TABLE "_rechtliches_v_version_impressum" DROP COLUMN "title";`)
}

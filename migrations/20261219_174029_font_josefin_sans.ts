import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_design_fonts_body" ADD VALUE 'josefin-sans';
  ALTER TYPE "public"."enum_design_fonts_heading" ADD VALUE 'josefin-sans';
  ALTER TYPE "public"."enum__design_v_version_fonts_body" ADD VALUE 'josefin-sans';
  ALTER TYPE "public"."enum__design_v_version_fonts_heading" ADD VALUE 'josefin-sans';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "design" ALTER COLUMN "fonts_body" SET DATA TYPE text;
  ALTER TABLE "design" ALTER COLUMN "fonts_body" SET DEFAULT 'geist'::text;
  DROP TYPE "public"."enum_design_fonts_body";
  CREATE TYPE "public"."enum_design_fonts_body" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  ALTER TABLE "design" ALTER COLUMN "fonts_body" SET DEFAULT 'geist'::"public"."enum_design_fonts_body";
  ALTER TABLE "design" ALTER COLUMN "fonts_body" SET DATA TYPE "public"."enum_design_fonts_body" USING "fonts_body"::"public"."enum_design_fonts_body";
  ALTER TABLE "design" ALTER COLUMN "fonts_heading" SET DATA TYPE text;
  ALTER TABLE "design" ALTER COLUMN "fonts_heading" SET DEFAULT 'young-serif'::text;
  DROP TYPE "public"."enum_design_fonts_heading";
  CREATE TYPE "public"."enum_design_fonts_heading" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  ALTER TABLE "design" ALTER COLUMN "fonts_heading" SET DEFAULT 'young-serif'::"public"."enum_design_fonts_heading";
  ALTER TABLE "design" ALTER COLUMN "fonts_heading" SET DATA TYPE "public"."enum_design_fonts_heading" USING "fonts_heading"::"public"."enum_design_fonts_heading";
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_body" SET DATA TYPE text;
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_body" SET DEFAULT 'geist'::text;
  DROP TYPE "public"."enum__design_v_version_fonts_body";
  CREATE TYPE "public"."enum__design_v_version_fonts_body" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_body" SET DEFAULT 'geist'::"public"."enum__design_v_version_fonts_body";
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_body" SET DATA TYPE "public"."enum__design_v_version_fonts_body" USING "version_fonts_body"::"public"."enum__design_v_version_fonts_body";
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_heading" SET DATA TYPE text;
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_heading" SET DEFAULT 'young-serif'::text;
  DROP TYPE "public"."enum__design_v_version_fonts_heading";
  CREATE TYPE "public"."enum__design_v_version_fonts_heading" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_heading" SET DEFAULT 'young-serif'::"public"."enum__design_v_version_fonts_heading";
  ALTER TABLE "_design_v" ALTER COLUMN "version_fonts_heading" SET DATA TYPE "public"."enum__design_v_version_fonts_heading" USING "version_fonts_heading"::"public"."enum__design_v_version_fonts_heading";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_design_fonts_body" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  CREATE TYPE "public"."enum_design_fonts_heading" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  CREATE TYPE "public"."enum_design_shape_box" AS ENUM('0rem', '0.25rem', '0.375rem', '0.5rem', '1rem', '2rem', '9999px');
  CREATE TYPE "public"."enum_design_shape_button" AS ENUM('0rem', '0.25rem', '0.375rem', '0.5rem', '1rem', '2rem', '9999px');
  CREATE TYPE "public"."enum_design_shape_field" AS ENUM('0rem', '0.25rem', '0.375rem', '0.5rem', '1rem', '2rem', '9999px');
  CREATE TYPE "public"."enum_design_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__design_v_version_fonts_body" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  CREATE TYPE "public"."enum__design_v_version_fonts_heading" AS ENUM('geist', 'inter', 'nunito-sans', 'source-sans', 'figtree', 'young-serif', 'fraunces', 'playfair-display', 'lora', 'dm-serif-display');
  CREATE TYPE "public"."enum__design_v_version_shape_box" AS ENUM('0rem', '0.25rem', '0.375rem', '0.5rem', '1rem', '2rem', '9999px');
  CREATE TYPE "public"."enum__design_v_version_shape_button" AS ENUM('0rem', '0.25rem', '0.375rem', '0.5rem', '1rem', '2rem', '9999px');
  CREATE TYPE "public"."enum__design_v_version_shape_field" AS ENUM('0rem', '0.25rem', '0.375rem', '0.5rem', '1rem', '2rem', '9999px');
  CREATE TYPE "public"."enum__design_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "design" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"colors_primary" varchar DEFAULT 'oklch(50% 0.08 180)',
  	"colors_primary_content" varchar DEFAULT '#f4f8f6',
  	"colors_secondary" varchar DEFAULT 'oklch(89.6% 0.0631 170.97)',
  	"colors_secondary_content" varchar DEFAULT '#133b38',
  	"colors_accent" varchar DEFAULT 'oklch(64.6% 0.2588 2.9)',
  	"colors_accent_content" varchar DEFAULT '#ffffff',
  	"colors_neutral" varchar DEFAULT '#133b38',
  	"colors_neutral_content" varchar DEFAULT '#f4f8f6',
  	"colors_base100" varchar DEFAULT '#f4f8f6',
  	"colors_base200" varchar DEFAULT '#dfeae5',
  	"colors_base300" varchar DEFAULT '#bfd0c9',
  	"colors_base_content" varchar DEFAULT '#133b38',
  	"colors_aura" varchar DEFAULT 'oklch(68% 0.12 171 / 0.6)',
  	"colors_cta_overlay" varchar DEFAULT 'oklch(40% 0.07 180 / 0.85)',
  	"fonts_body" "enum_design_fonts_body" DEFAULT 'geist',
  	"fonts_heading" "enum_design_fonts_heading" DEFAULT 'young-serif',
  	"shape_box" "enum_design_shape_box" DEFAULT '0.5rem',
  	"shape_button" "enum_design_shape_button" DEFAULT '9999px',
  	"shape_field" "enum_design_shape_field" DEFAULT '0.375rem',
  	"_status" "enum_design_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_design_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_colors_primary" varchar DEFAULT 'oklch(50% 0.08 180)',
  	"version_colors_primary_content" varchar DEFAULT '#f4f8f6',
  	"version_colors_secondary" varchar DEFAULT 'oklch(89.6% 0.0631 170.97)',
  	"version_colors_secondary_content" varchar DEFAULT '#133b38',
  	"version_colors_accent" varchar DEFAULT 'oklch(64.6% 0.2588 2.9)',
  	"version_colors_accent_content" varchar DEFAULT '#ffffff',
  	"version_colors_neutral" varchar DEFAULT '#133b38',
  	"version_colors_neutral_content" varchar DEFAULT '#f4f8f6',
  	"version_colors_base100" varchar DEFAULT '#f4f8f6',
  	"version_colors_base200" varchar DEFAULT '#dfeae5',
  	"version_colors_base300" varchar DEFAULT '#bfd0c9',
  	"version_colors_base_content" varchar DEFAULT '#133b38',
  	"version_colors_aura" varchar DEFAULT 'oklch(68% 0.12 171 / 0.6)',
  	"version_colors_cta_overlay" varchar DEFAULT 'oklch(40% 0.07 180 / 0.85)',
  	"version_fonts_body" "enum__design_v_version_fonts_body" DEFAULT 'geist',
  	"version_fonts_heading" "enum__design_v_version_fonts_heading" DEFAULT 'young-serif',
  	"version_shape_box" "enum__design_v_version_shape_box" DEFAULT '0.5rem',
  	"version_shape_button" "enum__design_v_version_shape_button" DEFAULT '9999px',
  	"version_shape_field" "enum__design_v_version_shape_field" DEFAULT '0.375rem',
  	"version__status" "enum__design_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE INDEX "design__status_idx" ON "design" USING btree ("_status");
  CREATE INDEX "_design_v_version_version__status_idx" ON "_design_v" USING btree ("version__status");
  CREATE INDEX "_design_v_created_at_idx" ON "_design_v" USING btree ("created_at");
  CREATE INDEX "_design_v_updated_at_idx" ON "_design_v" USING btree ("updated_at");
  CREATE INDEX "_design_v_latest_idx" ON "_design_v" USING btree ("latest");
  CREATE INDEX "_design_v_autosave_idx" ON "_design_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "design" CASCADE;
  DROP TABLE "_design_v" CASCADE;
  DROP TYPE "public"."enum_design_fonts_body";
  DROP TYPE "public"."enum_design_fonts_heading";
  DROP TYPE "public"."enum_design_shape_box";
  DROP TYPE "public"."enum_design_shape_button";
  DROP TYPE "public"."enum_design_shape_field";
  DROP TYPE "public"."enum_design_status";
  DROP TYPE "public"."enum__design_v_version_fonts_body";
  DROP TYPE "public"."enum__design_v_version_fonts_heading";
  DROP TYPE "public"."enum__design_v_version_shape_box";
  DROP TYPE "public"."enum__design_v_version_shape_button";
  DROP TYPE "public"."enum__design_v_version_shape_field";
  DROP TYPE "public"."enum__design_v_version_status";`)
}

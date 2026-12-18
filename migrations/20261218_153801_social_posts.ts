import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_social_posts_slides_template" AS ENUM('hook', 'mythos', 'inhalt', 'tool', 'zitat', 'cta');
  CREATE TYPE "public"."enum_social_posts_pillar" AS ENUM('mythos', 'gefuehl', 'tool', 'ablauf', 'persoenlich');
  CREATE TYPE "public"."enum_social_posts_format" AS ENUM('karussell', 'reel', 'einzelbild');
  CREATE TYPE "public"."enum_social_posts_status" AS ENUM('idee', 'entwurf', 'freigegeben', 'geplant', 'gepostet');
  CREATE TABLE "social_posts_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"template" "enum_social_posts_slides_template" DEFAULT 'inhalt' NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"highlight" varchar,
  	"text" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "social_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"pillar" "enum_social_posts_pillar",
  	"format" "enum_social_posts_format" DEFAULT 'karussell',
  	"voice_note_id" integer,
  	"skill_import" varchar,
  	"notes" varchar,
  	"transcript" varchar,
  	"caption" varchar,
  	"hashtags" varchar,
  	"reel_script" varchar,
  	"status" "enum_social_posts_status" DEFAULT 'idee' NOT NULL,
  	"planned_at" timestamp(3) with time zone,
  	"review_note" varchar,
  	"instagram_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "voice_notes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "social_posts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "voice_notes_id" integer;
  ALTER TABLE "social_posts_slides" ADD CONSTRAINT "social_posts_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "social_posts" ADD CONSTRAINT "social_posts_voice_note_id_voice_notes_id_fk" FOREIGN KEY ("voice_note_id") REFERENCES "public"."voice_notes"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "social_posts_slides_order_idx" ON "social_posts_slides" USING btree ("_order");
  CREATE INDEX "social_posts_slides_parent_id_idx" ON "social_posts_slides" USING btree ("_parent_id");
  CREATE INDEX "social_posts_voice_note_idx" ON "social_posts" USING btree ("voice_note_id");
  CREATE INDEX "social_posts_updated_at_idx" ON "social_posts" USING btree ("updated_at");
  CREATE INDEX "social_posts_created_at_idx" ON "social_posts" USING btree ("created_at");
  CREATE INDEX "voice_notes_updated_at_idx" ON "voice_notes" USING btree ("updated_at");
  CREATE INDEX "voice_notes_created_at_idx" ON "voice_notes" USING btree ("created_at");
  CREATE UNIQUE INDEX "voice_notes_filename_idx" ON "voice_notes" USING btree ("filename");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_social_posts_fk" FOREIGN KEY ("social_posts_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_voice_notes_fk" FOREIGN KEY ("voice_notes_id") REFERENCES "public"."voice_notes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_social_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("social_posts_id");
  CREATE INDEX "payload_locked_documents_rels_voice_notes_id_idx" ON "payload_locked_documents_rels" USING btree ("voice_notes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "social_posts_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "social_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "voice_notes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "social_posts_slides" CASCADE;
  DROP TABLE "social_posts" CASCADE;
  DROP TABLE "voice_notes" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_social_posts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_voice_notes_fk";
  
  DROP INDEX "payload_locked_documents_rels_social_posts_id_idx";
  DROP INDEX "payload_locked_documents_rels_voice_notes_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "social_posts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "voice_notes_id";
  DROP TYPE "public"."enum_social_posts_slides_template";
  DROP TYPE "public"."enum_social_posts_pillar";
  DROP TYPE "public"."enum_social_posts_format";
  DROP TYPE "public"."enum_social_posts_status";`)
}

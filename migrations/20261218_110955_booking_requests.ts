import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_bookings_status" AS ENUM('angefragt', 'bestaetigt', 'abgelehnt');
  CREATE TABLE "bookings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_bookings_status" DEFAULT 'angefragt' NOT NULL,
  	"slot" varchar,
  	"minutes" numeric DEFAULT 60,
  	"service" varchar,
  	"name" varchar NOT NULL,
  	"email" varchar,
  	"phone" varchar,
  	"title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "bookings_id" integer;
  ALTER TABLE "termin_buchen" ADD COLUMN "booking_legend_free" varchar DEFAULT 'frei';
  ALTER TABLE "termin_buchen" ADD COLUMN "booking_legend_booked" varchar DEFAULT 'belegt';
  ALTER TABLE "termin_buchen" ADD COLUMN "booking_legend_unavailable" varchar DEFAULT 'nicht verfügbar';
  ALTER TABLE "termin_buchen" ADD COLUMN "booking_closed" varchar DEFAULT 'geschlossen';
  ALTER TABLE "termin_buchen" ADD COLUMN "booking_errors_too_many" varchar DEFAULT 'Du hast schon mehrere offene Anfragen. Ich melde mich bald, oder schreib mir direkt:';
  ALTER TABLE "_termin_buchen_v" ADD COLUMN "version_booking_legend_free" varchar DEFAULT 'frei';
  ALTER TABLE "_termin_buchen_v" ADD COLUMN "version_booking_legend_booked" varchar DEFAULT 'belegt';
  ALTER TABLE "_termin_buchen_v" ADD COLUMN "version_booking_legend_unavailable" varchar DEFAULT 'nicht verfügbar';
  ALTER TABLE "_termin_buchen_v" ADD COLUMN "version_booking_closed" varchar DEFAULT 'geschlossen';
  ALTER TABLE "_termin_buchen_v" ADD COLUMN "version_booking_errors_too_many" varchar DEFAULT 'Du hast schon mehrere offene Anfragen. Ich melde mich bald, oder schreib mir direkt:';
  CREATE INDEX "bookings_updated_at_idx" ON "bookings" USING btree ("updated_at");
  CREATE INDEX "bookings_created_at_idx" ON "bookings" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_bookings_fk" FOREIGN KEY ("bookings_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_bookings_id_idx" ON "payload_locked_documents_rels" USING btree ("bookings_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "bookings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "bookings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_bookings_fk";
  
  DROP INDEX "payload_locked_documents_rels_bookings_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "bookings_id";
  ALTER TABLE "termin_buchen" DROP COLUMN "booking_legend_free";
  ALTER TABLE "termin_buchen" DROP COLUMN "booking_legend_booked";
  ALTER TABLE "termin_buchen" DROP COLUMN "booking_legend_unavailable";
  ALTER TABLE "termin_buchen" DROP COLUMN "booking_closed";
  ALTER TABLE "termin_buchen" DROP COLUMN "booking_errors_too_many";
  ALTER TABLE "_termin_buchen_v" DROP COLUMN "version_booking_legend_free";
  ALTER TABLE "_termin_buchen_v" DROP COLUMN "version_booking_legend_booked";
  ALTER TABLE "_termin_buchen_v" DROP COLUMN "version_booking_legend_unavailable";
  ALTER TABLE "_termin_buchen_v" DROP COLUMN "version_booking_closed";
  ALTER TABLE "_termin_buchen_v" DROP COLUMN "version_booking_errors_too_many";
  DROP TYPE "public"."enum_bookings_status";`)
}

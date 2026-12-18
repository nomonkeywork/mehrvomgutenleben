import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_invoices_items_leistung" AS ENUM('erstgespraech', 'einzelsitzung', 'paket-adhs-clarity-kickstart', 'paket-adhs-deep-dive', 'paket-adhs-journey', 'paket-sanfter-start', 'paket-new-patterns', 'paket-life-reset');
  CREATE TYPE "public"."enum_invoices_status" AS ENUM('offen', 'bezahlt', 'storniert');
  CREATE TABLE "invoices_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"leistung" "enum_invoices_items_leistung",
  	"beschreibung" varchar,
  	"menge" numeric DEFAULT 1,
  	"preis" numeric
  );
  
  CREATE TABLE "invoices" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"date" timestamp(3) with time zone,
  	"leistungsdatum" varchar,
  	"recipient_name" varchar NOT NULL,
  	"recipient_email" varchar,
  	"recipient_address" varchar,
  	"mwst" numeric,
  	"status" "enum_invoices_status" DEFAULT 'offen' NOT NULL,
  	"paid_on" timestamp(3) with time zone,
  	"betrag" numeric,
  	"booking_id" integer,
  	"sent_at" timestamp(3) with time zone,
  	"verlauf" varchar,
  	"title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "invoice_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"absender" varchar DEFAULT 'Meike Schumann
  Heilpraktiker*in für Psychotherapie
  Knibbeshof 7
  30900 Wedemark',
  	"steuernummer" varchar DEFAULT '16/142/22085',
  	"mwst" numeric DEFAULT 19,
  	"hinweis" varchar,
  	"zahlungsziel" numeric DEFAULT 14,
  	"abschluss" varchar DEFAULT 'Vielen Dank für dein Vertrauen.
  Herzliche Grüße, Meike Schumann',
  	"iban" varchar,
  	"bic" varchar,
  	"kontoinhaber" varchar,
  	"bank" varchar,
  	"verwendungszweck" varchar DEFAULT 'Rechnung {rechnungsnummer}',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "invoices_id" integer;
  ALTER TABLE "emails" ADD COLUMN "rechnung_betreff" varchar DEFAULT 'Deine Rechnung {rechnungsnummer}';
  ALTER TABLE "emails" ADD COLUMN "rechnung_ueberschrift" varchar DEFAULT 'Deine Rechnung';
  ALTER TABLE "emails" ADD COLUMN "rechnung_text" varchar DEFAULT 'Hallo {vorname},
  
  anbei erhältst du die Rechnung **{rechnungsnummer}** über **{betrag}** als PDF.
  
  Bitte überweise den Betrag bis zum **{faellig}** auf das in der Rechnung angegebene Konto. Am einfachsten scannst du den GiroCode auf der Rechnung mit deiner Banking-App.';
  ALTER TABLE "emails" ADD COLUMN "rechnung_button" varchar DEFAULT '';
  ALTER TABLE "_emails_v" ADD COLUMN "version_rechnung_betreff" varchar DEFAULT 'Deine Rechnung {rechnungsnummer}';
  ALTER TABLE "_emails_v" ADD COLUMN "version_rechnung_ueberschrift" varchar DEFAULT 'Deine Rechnung';
  ALTER TABLE "_emails_v" ADD COLUMN "version_rechnung_text" varchar DEFAULT 'Hallo {vorname},
  
  anbei erhältst du die Rechnung **{rechnungsnummer}** über **{betrag}** als PDF.
  
  Bitte überweise den Betrag bis zum **{faellig}** auf das in der Rechnung angegebene Konto. Am einfachsten scannst du den GiroCode auf der Rechnung mit deiner Banking-App.';
  ALTER TABLE "_emails_v" ADD COLUMN "version_rechnung_button" varchar DEFAULT '';
  ALTER TABLE "invoices_items" ADD CONSTRAINT "invoices_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."invoices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "invoices" ADD CONSTRAINT "invoices_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "invoices_items_order_idx" ON "invoices_items" USING btree ("_order");
  CREATE INDEX "invoices_items_parent_id_idx" ON "invoices_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "invoices_number_idx" ON "invoices" USING btree ("number");
  CREATE INDEX "invoices_booking_idx" ON "invoices" USING btree ("booking_id");
  CREATE INDEX "invoices_updated_at_idx" ON "invoices" USING btree ("updated_at");
  CREATE INDEX "invoices_created_at_idx" ON "invoices" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_invoices_fk" FOREIGN KEY ("invoices_id") REFERENCES "public"."invoices"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_invoices_id_idx" ON "payload_locked_documents_rels" USING btree ("invoices_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "invoices_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "invoices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "invoice_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "invoices_items" CASCADE;
  DROP TABLE "invoices" CASCADE;
  DROP TABLE "invoice_settings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_invoices_fk";
  
  DROP INDEX "payload_locked_documents_rels_invoices_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "invoices_id";
  ALTER TABLE "emails" DROP COLUMN "rechnung_betreff";
  ALTER TABLE "emails" DROP COLUMN "rechnung_ueberschrift";
  ALTER TABLE "emails" DROP COLUMN "rechnung_text";
  ALTER TABLE "emails" DROP COLUMN "rechnung_button";
  ALTER TABLE "_emails_v" DROP COLUMN "version_rechnung_betreff";
  ALTER TABLE "_emails_v" DROP COLUMN "version_rechnung_ueberschrift";
  ALTER TABLE "_emails_v" DROP COLUMN "version_rechnung_text";
  ALTER TABLE "_emails_v" DROP COLUMN "version_rechnung_button";
  DROP TYPE "public"."enum_invoices_items_leistung";
  DROP TYPE "public"."enum_invoices_status";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_emails_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__emails_v_version_status" AS ENUM('draft', 'published');
  ALTER TYPE "public"."enum_bookings_status" ADD VALUE 'storniert';
  CREATE TABLE "emails" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"allgemein_signatur" varchar DEFAULT 'Herzliche Grüße
  Meike Schumann',
  	"allgemein_hinweis" varchar DEFAULT 'Du bekommst diese E-Mail, weil auf mehrvomgutenleben.de mit dieser Adresse ein Termin angefragt wurde.',
  	"anfrage_betreff" varchar DEFAULT 'Deine Terminanfrage bei Mehr vom guten Leben',
  	"anfrage_ueberschrift" varchar DEFAULT 'Deine Anfrage ist angekommen',
  	"anfrage_text" varchar DEFAULT 'Hallo {vorname},
  
  vielen Dank für deine Anfrage. Ich habe sie erhalten und melde mich innerhalb eines Werktags bei dir.
  
  **{leistung}**
  {termin}
  
  Der Termin ist fest, sobald ich ihn bestätige. Dazu bekommst du eine weitere E-Mail.',
  	"anfrage_button" varchar DEFAULT 'Anfrage ändern oder absagen',
  	"anfrage_admin_betreff" varchar DEFAULT 'Neue Terminanfrage: {leistung} – {termin}',
  	"anfrage_admin_ueberschrift" varchar DEFAULT 'Neue Terminanfrage',
  	"anfrage_admin_text" varchar DEFAULT '**{name}** hat einen Termin angefragt.
  
  **Leistung:** {leistung}
  **Wunschtermin:** {termin}
  **E-Mail:** {email}
  **Telefon:** {telefon}
  
  Mit „Antworten“ schreibst du direkt an {vorname}. Bestätigen oder ablehnen im Admin, die Person bekommt dann automatisch eine E-Mail.',
  	"anfrage_admin_button" varchar DEFAULT 'Anfrage im Admin öffnen',
  	"bestaetigt_betreff" varchar DEFAULT 'Termin bestätigt: {termin}',
  	"bestaetigt_ueberschrift" varchar DEFAULT 'Dein Termin steht',
  	"bestaetigt_text" varchar DEFAULT 'Hallo {vorname},
  
  dein Termin ist bestätigt:
  
  **{leistung}**
  {termin}
  
  Ich freue mich auf unser Gespräch. Falls etwas dazwischenkommt, kannst du den Termin über den Button ändern oder absagen.',
  	"bestaetigt_button" varchar DEFAULT 'Termin ändern oder absagen',
  	"verschoben_betreff" varchar DEFAULT 'Neuer Termin: {termin}',
  	"verschoben_ueberschrift" varchar DEFAULT 'Dein Termin wurde verschoben',
  	"verschoben_text" varchar DEFAULT 'Hallo {vorname},
  
  dein Termin hat sich geändert. Neu:
  
  **{leistung}**
  {termin}
  
  Bisher: {alter_termin}
  
  Wenn der neue Termin nicht passt, kannst du ihn über den Button ändern oder absagen.',
  	"verschoben_button" varchar DEFAULT 'Termin ändern oder absagen',
  	"abgesagt_betreff" varchar DEFAULT 'Absage: {leistung} – {termin}',
  	"abgesagt_ueberschrift" varchar DEFAULT 'Der Termin ist leider nicht möglich',
  	"abgesagt_text" varchar DEFAULT 'Hallo {vorname},
  
  leider kann der Termin **{termin}** ({leistung}) nicht stattfinden. Bitte entschuldige.
  
  Über den Button kannst du dir gerne einen neuen Termin aussuchen.',
  	"abgesagt_button" varchar DEFAULT 'Neuen Termin wählen',
  	"aenderung_betreff" varchar DEFAULT 'Deine Terminänderung ist angekommen',
  	"aenderung_ueberschrift" varchar DEFAULT 'Dein Änderungswunsch ist angekommen',
  	"aenderung_text" varchar DEFAULT 'Hallo {vorname},
  
  du möchtest deinen Termin verlegen:
  
  **{leistung}**
  Neu: {termin}
  Bisher: {alter_termin}
  
  Ich prüfe den neuen Termin und bestätige ihn dir per E-Mail.',
  	"aenderung_button" varchar DEFAULT 'Anfrage ändern oder absagen',
  	"aenderung_admin_betreff" varchar DEFAULT 'Terminänderung: {name} – {termin}',
  	"aenderung_admin_ueberschrift" varchar DEFAULT 'Terminänderung',
  	"aenderung_admin_text" varchar DEFAULT '**{name}** möchte den Termin verlegen.
  
  **Leistung:** {leistung}
  **Neu:** {termin}
  **Bisher:** {alter_termin}
  **E-Mail:** {email}
  **Telefon:** {telefon}
  
  Die Anfrage steht wieder auf „Angefragt“ und muss neu bestätigt werden.',
  	"aenderung_admin_button" varchar DEFAULT 'Anfrage im Admin öffnen',
  	"storniert_betreff" varchar DEFAULT 'Termin abgesagt: {termin}',
  	"storniert_ueberschrift" varchar DEFAULT 'Dein Termin ist abgesagt',
  	"storniert_text" varchar DEFAULT 'Hallo {vorname},
  
  du hast diesen Termin abgesagt:
  
  **{leistung}**
  {termin}
  
  Wenn du einen neuen Termin möchtest, findest du freie Zeiten über den Button.',
  	"storniert_button" varchar DEFAULT 'Neuen Termin wählen',
  	"storniert_admin_betreff" varchar DEFAULT 'Absage: {name} – {termin}',
  	"storniert_admin_ueberschrift" varchar DEFAULT 'Termin abgesagt',
  	"storniert_admin_text" varchar DEFAULT '**{name}** hat den Termin abgesagt.
  
  **Leistung:** {leistung}
  **Termin:** {termin}
  **E-Mail:** {email}
  **Telefon:** {telefon}
  
  Die Zeit ist auf der Website frei.',
  	"storniert_admin_button" varchar DEFAULT 'Anfrage im Admin öffnen',
  	"_status" "enum_emails_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_emails_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_allgemein_signatur" varchar DEFAULT 'Herzliche Grüße
  Meike Schumann',
  	"version_allgemein_hinweis" varchar DEFAULT 'Du bekommst diese E-Mail, weil auf mehrvomgutenleben.de mit dieser Adresse ein Termin angefragt wurde.',
  	"version_anfrage_betreff" varchar DEFAULT 'Deine Terminanfrage bei Mehr vom guten Leben',
  	"version_anfrage_ueberschrift" varchar DEFAULT 'Deine Anfrage ist angekommen',
  	"version_anfrage_text" varchar DEFAULT 'Hallo {vorname},
  
  vielen Dank für deine Anfrage. Ich habe sie erhalten und melde mich innerhalb eines Werktags bei dir.
  
  **{leistung}**
  {termin}
  
  Der Termin ist fest, sobald ich ihn bestätige. Dazu bekommst du eine weitere E-Mail.',
  	"version_anfrage_button" varchar DEFAULT 'Anfrage ändern oder absagen',
  	"version_anfrage_admin_betreff" varchar DEFAULT 'Neue Terminanfrage: {leistung} – {termin}',
  	"version_anfrage_admin_ueberschrift" varchar DEFAULT 'Neue Terminanfrage',
  	"version_anfrage_admin_text" varchar DEFAULT '**{name}** hat einen Termin angefragt.
  
  **Leistung:** {leistung}
  **Wunschtermin:** {termin}
  **E-Mail:** {email}
  **Telefon:** {telefon}
  
  Mit „Antworten“ schreibst du direkt an {vorname}. Bestätigen oder ablehnen im Admin, die Person bekommt dann automatisch eine E-Mail.',
  	"version_anfrage_admin_button" varchar DEFAULT 'Anfrage im Admin öffnen',
  	"version_bestaetigt_betreff" varchar DEFAULT 'Termin bestätigt: {termin}',
  	"version_bestaetigt_ueberschrift" varchar DEFAULT 'Dein Termin steht',
  	"version_bestaetigt_text" varchar DEFAULT 'Hallo {vorname},
  
  dein Termin ist bestätigt:
  
  **{leistung}**
  {termin}
  
  Ich freue mich auf unser Gespräch. Falls etwas dazwischenkommt, kannst du den Termin über den Button ändern oder absagen.',
  	"version_bestaetigt_button" varchar DEFAULT 'Termin ändern oder absagen',
  	"version_verschoben_betreff" varchar DEFAULT 'Neuer Termin: {termin}',
  	"version_verschoben_ueberschrift" varchar DEFAULT 'Dein Termin wurde verschoben',
  	"version_verschoben_text" varchar DEFAULT 'Hallo {vorname},
  
  dein Termin hat sich geändert. Neu:
  
  **{leistung}**
  {termin}
  
  Bisher: {alter_termin}
  
  Wenn der neue Termin nicht passt, kannst du ihn über den Button ändern oder absagen.',
  	"version_verschoben_button" varchar DEFAULT 'Termin ändern oder absagen',
  	"version_abgesagt_betreff" varchar DEFAULT 'Absage: {leistung} – {termin}',
  	"version_abgesagt_ueberschrift" varchar DEFAULT 'Der Termin ist leider nicht möglich',
  	"version_abgesagt_text" varchar DEFAULT 'Hallo {vorname},
  
  leider kann der Termin **{termin}** ({leistung}) nicht stattfinden. Bitte entschuldige.
  
  Über den Button kannst du dir gerne einen neuen Termin aussuchen.',
  	"version_abgesagt_button" varchar DEFAULT 'Neuen Termin wählen',
  	"version_aenderung_betreff" varchar DEFAULT 'Deine Terminänderung ist angekommen',
  	"version_aenderung_ueberschrift" varchar DEFAULT 'Dein Änderungswunsch ist angekommen',
  	"version_aenderung_text" varchar DEFAULT 'Hallo {vorname},
  
  du möchtest deinen Termin verlegen:
  
  **{leistung}**
  Neu: {termin}
  Bisher: {alter_termin}
  
  Ich prüfe den neuen Termin und bestätige ihn dir per E-Mail.',
  	"version_aenderung_button" varchar DEFAULT 'Anfrage ändern oder absagen',
  	"version_aenderung_admin_betreff" varchar DEFAULT 'Terminänderung: {name} – {termin}',
  	"version_aenderung_admin_ueberschrift" varchar DEFAULT 'Terminänderung',
  	"version_aenderung_admin_text" varchar DEFAULT '**{name}** möchte den Termin verlegen.
  
  **Leistung:** {leistung}
  **Neu:** {termin}
  **Bisher:** {alter_termin}
  **E-Mail:** {email}
  **Telefon:** {telefon}
  
  Die Anfrage steht wieder auf „Angefragt“ und muss neu bestätigt werden.',
  	"version_aenderung_admin_button" varchar DEFAULT 'Anfrage im Admin öffnen',
  	"version_storniert_betreff" varchar DEFAULT 'Termin abgesagt: {termin}',
  	"version_storniert_ueberschrift" varchar DEFAULT 'Dein Termin ist abgesagt',
  	"version_storniert_text" varchar DEFAULT 'Hallo {vorname},
  
  du hast diesen Termin abgesagt:
  
  **{leistung}**
  {termin}
  
  Wenn du einen neuen Termin möchtest, findest du freie Zeiten über den Button.',
  	"version_storniert_button" varchar DEFAULT 'Neuen Termin wählen',
  	"version_storniert_admin_betreff" varchar DEFAULT 'Absage: {name} – {termin}',
  	"version_storniert_admin_ueberschrift" varchar DEFAULT 'Termin abgesagt',
  	"version_storniert_admin_text" varchar DEFAULT '**{name}** hat den Termin abgesagt.
  
  **Leistung:** {leistung}
  **Termin:** {termin}
  **E-Mail:** {email}
  **Telefon:** {telefon}
  
  Die Zeit ist auf der Website frei.',
  	"version_storniert_admin_button" varchar DEFAULT 'Anfrage im Admin öffnen',
  	"version__status" "enum__emails_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "mail_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"test_to" varchar,
  	"admin_email" varchar,
  	"bcc" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "bookings" ADD COLUMN "verlauf" varchar;
  CREATE INDEX "emails__status_idx" ON "emails" USING btree ("_status");
  CREATE INDEX "_emails_v_version_version__status_idx" ON "_emails_v" USING btree ("version__status");
  CREATE INDEX "_emails_v_created_at_idx" ON "_emails_v" USING btree ("created_at");
  CREATE INDEX "_emails_v_updated_at_idx" ON "_emails_v" USING btree ("updated_at");
  CREATE INDEX "_emails_v_latest_idx" ON "_emails_v" USING btree ("latest");
  CREATE INDEX "_emails_v_autosave_idx" ON "_emails_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "emails" CASCADE;
  DROP TABLE "_emails_v" CASCADE;
  DROP TABLE "mail_settings" CASCADE;
  ALTER TABLE "bookings" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "bookings" ALTER COLUMN "status" SET DEFAULT 'angefragt'::text;
  DROP TYPE "public"."enum_bookings_status";
  CREATE TYPE "public"."enum_bookings_status" AS ENUM('angefragt', 'bestaetigt', 'abgelehnt');
  ALTER TABLE "bookings" ALTER COLUMN "status" SET DEFAULT 'angefragt'::"public"."enum_bookings_status";
  ALTER TABLE "bookings" ALTER COLUMN "status" SET DATA TYPE "public"."enum_bookings_status" USING "status"::"public"."enum_bookings_status";
  ALTER TABLE "bookings" DROP COLUMN "verlauf";
  DROP TYPE "public"."enum_emails_status";
  DROP TYPE "public"."enum__emails_v_version_status";`)
}

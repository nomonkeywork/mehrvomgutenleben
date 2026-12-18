import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'user');
  CREATE TYPE "public"."enum_termine_services_group" AS ENUM('privat', 'unternehmen');
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"blur_data_u_r_l" varchar,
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
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar,
  	"username" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "website_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "website_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "website_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "website_footer_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "website" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_title" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS-Diagnostik und Coaching',
  	"site_brand" varchar DEFAULT 'Mehr vom guten Leben',
  	"site_person" varchar DEFAULT 'Meike Schumann',
  	"site_tagline" varchar DEFAULT 'Online Psychotherapie für Privatpersonen und Unternehmen',
  	"site_description" varchar DEFAULT 'Meike Schumann – Heilpraktikerin für Psychotherapie, ADHS-Diagnostik & Coaching. Online und in Präsenz, auf Deutsch und Englisch.',
  	"site_cta_label" varchar DEFAULT 'Kostenloses Erstgespräch*',
  	"site_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"site_cta_note" varchar DEFAULT '*10 minütiges, kostenloses Erstgespräch',
  	"nav_cta_label" varchar DEFAULT 'Termin buchen',
  	"nav_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"phone_label" varchar DEFAULT '+49(0) 151 287 798 01',
  	"phone_href" varchar DEFAULT 'tel:+4915128779801',
  	"email_label" varchar DEFAULT 'E-Mail schreiben',
  	"email_href" varchar DEFAULT 'mailto:meike.schumann@mehrvomgutenleben.de',
  	"footer_copyright" varchar DEFAULT '© 2026 Meike Schumann',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "startseite_welcome_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "startseite_adhs_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "startseite_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "startseite_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "startseite_services_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric
  );
  
  CREATE TABLE "startseite_services_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "startseite_approach_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "startseite_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "startseite_business_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "startseite_business_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"sub" varchar
  );
  
  CREATE TABLE "startseite_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar
  );
  
  CREATE TABLE "startseite_cta_band_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "startseite" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_eyebrow" varchar DEFAULT 'ADHS im Erwachsenenalter',
  	"hero_headline" varchar DEFAULT '„Zu sensibel, zu viel, zu bunt, zu anders"',
  	"hero_sub" varchar DEFAULT '- und endlich verstehen, warum.',
  	"hero_cta_label" varchar DEFAULT 'Kostenloses Kennenlerngespräch',
  	"hero_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"hero_secondary_label" varchar DEFAULT 'Mehr über mich',
  	"hero_secondary_href" varchar DEFAULT '/ueber-mich',
  	"welcome_eyebrow" varchar DEFAULT 'WILLKOMMEN',
  	"welcome_title" varchar DEFAULT 'Ich bin Meike Schumann',
  	"welcome_lead" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, systemischer Coach, ADHS-Expertin und selbst betroffen.',
  	"adhs_eyebrow" varchar DEFAULT 'ADHS im Erwachsenenalter',
  	"adhs_title" varchar DEFAULT 'ADHS Diagnostik und Therapie online',
  	"adhs_intro" varchar DEFAULT 'Viele Erwachsene und junge Erwachsene erleben seit Jahren innere Unruhe, Konzentrationsprobleme oder emotionale Achterbahnfahrten ohne zu wissen, dass dahinter eine ADHS stehen kann. Besonders Frauen werden oft erst spät diagnostiziert.',
  	"adhs_link_label" varchar DEFAULT 'Mehr erfahren',
  	"adhs_link_href" varchar DEFAULT '/online-therapie/adhs-therapie',
  	"benefits_eyebrow" varchar DEFAULT 'ADHS im Erwachsenenalter',
  	"benefits_title" varchar DEFAULT 'ADHS Diagnostik und Therapie online',
  	"benefits_intro" varchar DEFAULT 'Viele Erwachsene und junge Erwachsene erleben seit Jahren innere Unruhe, Konzentrationsprobleme oder emotionale Achterbahnfahrten ohne zu wissen, dass dahinter eine ADHS stehen kann. Besonders Frauen werden oft erst spät diagnostiziert.',
  	"services_eyebrow" varchar DEFAULT 'THERAPIE & COACHING',
  	"services_title" varchar DEFAULT 'Online Therapie bei ADHS, Angst, Depression und Burnout',
  	"services_intro" varchar DEFAULT 'Ich begleite dich bei ADHS, Ängsten, Depressionen, innerer Unruhe, Krisen oder wenn du dich neu sortieren möchtest.',
  	"services_link_label" varchar DEFAULT 'Alle Therapie Angebote ansehen',
  	"services_link_href" varchar DEFAULT '/online-therapie',
  	"approach_eyebrow" varchar DEFAULT 'MEIN ANSATZ',
  	"approach_title" varchar DEFAULT 'Verhaltenstherapie online und Systemisches Coaching',
  	"approach_intro" varchar DEFAULT 'Mein Ansatz verbindet verschiedene Methoden, die ich individuell auf dich abstimme. Mir ist wichtig, dass du nicht nur verstehst, warum es dir so geht, sondern konkrete, alltagstaugliche Schritte findest.',
  	"approach_link_label" varchar DEFAULT 'Mehr erfahren',
  	"approach_link_href" varchar DEFAULT '/online-therapie/verhaltenstherapie',
  	"process_eyebrow" varchar DEFAULT 'SO FUNKTIONIERT ES',
  	"process_title" varchar DEFAULT 'Psychotherapie online: So starten wir',
  	"process_intro" varchar DEFAULT 'Vom ersten Kontakt bis zur Zusammenarbeit, einfach und unkompliziert.',
  	"business_eyebrow" varchar DEFAULT 'FÜR UNTERNEHMEN',
  	"business_title" varchar DEFAULT 'Mental Health First Aid',
  	"business_intro" varchar DEFAULT 'Erste Hilfe für die psychische Gesundheit im Unternehmen. Sensibilisierung, Früherkennung und sichere Handlungsschritte für Ihre Mitarbeitenden und Führungskräfte.',
  	"business_link_label" varchar DEFAULT 'Zum Kursangebot',
  	"business_link_href" varchar DEFAULT '/unternehmen#kursangebot',
  	"testimonials_eyebrow" varchar DEFAULT 'STIMMEN',
  	"testimonials_title" varchar DEFAULT 'Was Klient:innen sagen',
  	"cta_band_eyebrow" varchar DEFAULT 'BEREIT?',
  	"cta_band_title" varchar DEFAULT 'Kostenloses Kennenlerngespräch',
  	"cta_band_intro" varchar DEFAULT 'Bevor wir miteinander arbeiten, biete ich dir ein kurzes, unverbindliches Kennenlerngespräch per Videocall an.',
  	"cta_band_cta_label" varchar DEFAULT 'Kostenloses Erstgespräch*',
  	"cta_band_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"cta_band_note" varchar DEFAULT '*10 minütiges, kostenloses Erstgespräch',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "online_therapie_header_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "online_therapie_header_glance_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "online_therapie_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "online_therapie_hilfe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "online_therapie_angebot_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "online_therapie_kosten_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"book" varchar,
  	"note" varchar,
  	"price" varchar,
  	"duration" varchar
  );
  
  CREATE TABLE "online_therapie_pakete_groups_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"book" varchar,
  	"price" varchar,
  	"duration" varchar,
  	"sessions" varchar
  );
  
  CREATE TABLE "online_therapie_pakete_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"title" varchar
  );
  
  CREATE TABLE "online_therapie_vorteile_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "online_therapie_start_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "online_therapie_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "online_therapie" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar DEFAULT 'Online Therapie bei ADHS, Depression, Angst und Burnout',
  	"meta_description" varchar DEFAULT 'Schnelle Hilfe ohne Wartezeit. Kognitive Verhaltenstherapie, Systemisches Coaching und ADHS Diagnostik als Online-Psychotherapie. Auf Deutsch und Englisch, per Videocall.',
  	"header_eyebrow" varchar DEFAULT 'PSYCHOTHERAPIE ALS SELBSTZAHLER',
  	"header_title" varchar DEFAULT 'Online-Therapie bei ADHS, Depression, Angst und Burnout',
  	"header_lede" varchar DEFAULT 'Schnelle Hilfe ohne Wartezeit. Kognitive Verhaltenstherapie, Systemisches Coaching und ADHS Diagnostik als Online-Psychotherapie. Auf Deutsch und Englisch, per Videocall.',
  	"header_glance_title" varchar DEFAULT 'Preise',
  	"hilfe_eyebrow" varchar DEFAULT 'ONLINE PSYCHOTHERAPIE',
  	"hilfe_title" varchar DEFAULT 'Wobei ich dir helfen kann',
  	"hilfe_intro" varchar DEFAULT 'Ich begleite dich online bei ADHS, Ängsten, Depression, Burnout und in Lebenskrisen. Klar, strukturiert und mit Methoden, die in deinem Alltag funktionieren.',
  	"angebot_eyebrow" varchar DEFAULT 'MEIN ANGEBOT',
  	"angebot_title" varchar DEFAULT 'Online-Therapie und Coaching',
  	"angebot_intro" varchar DEFAULT 'Zwei Schwerpunkte, ein Ziel: dass du dich verstehst, neue Wege findest und konkrete Veränderung in deinem Alltag erlebst.',
  	"kosten_eyebrow" varchar DEFAULT 'FÜR PRIVATPERSONEN',
  	"kosten_title" varchar DEFAULT 'Psychotherapie online buchen',
  	"kosten_intro" varchar DEFAULT 'Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.',
  	"pakete_eyebrow" varchar DEFAULT 'PAKETE FÜR PRIVATPERSONEN',
  	"pakete_title" varchar DEFAULT 'Online Therapie Pakete für ADHS, Coaching und Verhaltenstherapie',
  	"pakete_intro" varchar DEFAULT 'Strukturierte Begleitung in Paketen mit 5, 8 oder 12 Sitzungen. Alle Pakete starten mit einer 90 Minuten Erstanamnese.',
  	"vorteile_eyebrow" varchar DEFAULT 'PSYCHOTHERAPIE ALS SELBSTZAHLER',
  	"vorteile_title" varchar DEFAULT 'Deine Vorteile als Selbstzahlerin',
  	"vorteile_intro" varchar DEFAULT 'Ich arbeite in einer Privatpraxis ohne Kassenzulassung. Die Kosten sind von dir selbst zu tragen. Einige private Versicherungen erstatten Heilpraktikerleistungen ganz oder teilweise.',
  	"start_eyebrow" varchar DEFAULT 'SO STARTEN WIR',
  	"start_title" varchar DEFAULT 'Dein Weg zur Online-Therapie',
  	"start_intro" varchar DEFAULT 'Vom Erstgespräch bis zur Begleitung. Einfach, transparent und auf dich abgestimmt.',
  	"faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"faq_title" varchar DEFAULT 'Fragen zur Online-Therapie',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "verhaltenstherapie_header_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "verhaltenstherapie_methoden_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "verhaltenstherapie_hilfe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "verhaltenstherapie_pakete_items_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "verhaltenstherapie_pakete_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"name" varchar,
  	"price" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "verhaltenstherapie_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "verhaltenstherapie" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar DEFAULT 'Verhaltenstherapie online: KVT, Systemisches Coaching, Life Coaching',
  	"meta_description" varchar DEFAULT 'Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching bei Depression, Angst, Burnout und Lebenskrisen. Evidenzbasiert, alltagstauglich und individuell auf dich abgestimmt. Online per Videocall, auf Deutsch und Englisch.',
  	"header_eyebrow" varchar DEFAULT 'ONLINE PSYCHOTHERAPIE',
  	"header_title" varchar DEFAULT 'Verhaltenstherapie und Coaching online',
  	"header_lede" varchar DEFAULT 'Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching bei Depression, Angst, Burnout und Lebenskrisen. Evidenzbasiert, alltagstauglich und individuell auf dich abgestimmt. Online per Videocall, auf Deutsch und Englisch.',
  	"methoden_eyebrow" varchar DEFAULT 'MEINE METHODEN',
  	"methoden_title" varchar DEFAULT 'Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching',
  	"methoden_intro" varchar DEFAULT 'Drei Ansätze, die ich individuell auf dich abstimme. Je nachdem, was du gerade brauchst, verbinden wir therapeutische Tiefe mit praktischem Coaching.',
  	"hilfe_eyebrow" varchar DEFAULT 'WOBEI ICH DIR HELFE',
  	"hilfe_title" varchar DEFAULT 'Online Therapie bei Depression, Angst, Burnout und Selbstzweifeln',
  	"hilfe_intro" varchar DEFAULT 'Mit Kognitiver Verhaltenstherapie online und Coaching begleite ich dich bei den Themen, die dein Leben gerade belasten.',
  	"pakete_eyebrow" varchar DEFAULT 'KVT Pakete',
  	"pakete_title" varchar DEFAULT 'Verhaltenstherapie online: Pakete für Therapie und Coaching',
  	"pakete_intro" varchar DEFAULT 'Wähle das Paket, das zu deiner Situation passt. Alle Pakete beginnen mit einer ausführlichen Erstanamnese.',
  	"faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"faq_title" varchar DEFAULT 'Fragen zur Online-Therapie',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "adhs_therapie_header_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "adhs_therapie_verstehen_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "adhs_therapie_ablauf_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "adhs_therapie_pakete_items_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "adhs_therapie_pakete_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"name" varchar,
  	"price" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "adhs_therapie_geschichte_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "adhs_therapie_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "adhs_therapie" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar DEFAULT 'ADHS Therapie online: Diagnostik, KVT und Strategien für Erwachsene',
  	"meta_description" varchar DEFAULT 'Diagnostik, Kognitive Verhaltenstherapie und alltagstaugliche Strategien für Erwachsene und junge Erwachsene. Online per Videocall, auf Deutsch und Englisch.',
  	"header_eyebrow" varchar DEFAULT 'ADHS IM ERWACHSENENALTER',
  	"header_title" varchar DEFAULT 'ADHS-Therapie online',
  	"header_lede" varchar DEFAULT 'Diagnostik, Kognitive Verhaltenstherapie und alltagstaugliche Strategien für Erwachsene und junge Erwachsene. Online per Videocall, auf Deutsch und Englisch.',
  	"verstehen_eyebrow" varchar DEFAULT 'ADHS IM ERWACHSENENALTER',
  	"verstehen_title" varchar DEFAULT 'ADHS erkennen und verstehen',
  	"ablauf_eyebrow" varchar DEFAULT 'ABLAUF',
  	"ablauf_title" varchar DEFAULT 'So läuft die ADHS-Diagnostik bei mir ab',
  	"ablauf_intro" varchar DEFAULT 'Der genaue Ablauf kann je nach Situation leicht variieren; typischerweise sieht er so aus:',
  	"pakete_eyebrow" varchar DEFAULT 'ADHS Pakete',
  	"pakete_title" varchar DEFAULT 'Strukturierte Begleitung für deinen Weg',
  	"pakete_intro" varchar DEFAULT 'Wähle das Paket, das zu deiner Situation passt. Alle Pakete beginnen mit einer ausführlichen Anamnese.',
  	"geschichte_eyebrow" varchar DEFAULT 'WARUM ICH ADHS VERSTEHE',
  	"geschichte_title" varchar DEFAULT 'Meine eigene ADHS-Diagnose kam spät',
  	"faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"faq_title" varchar DEFAULT 'Fragen zur ADHS-Diagnostik',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "unternehmen_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "unternehmen_challenges_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"solution" varchar
  );
  
  CREATE TABLE "unternehmen_mhfa_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "unternehmen_audiences_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "unternehmen_collaboration_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "unternehmen_course_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "unternehmen_course_goal_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "unternehmen_course_contents_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "unternehmen_formats_packages_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "unternehmen_formats_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"name" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar
  );
  
  CREATE TABLE "unternehmen_organisation_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "unternehmen_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "unternehmen" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar DEFAULT 'Mental Health für Unternehmen: Workshops und Training',
  	"meta_description" varchar DEFAULT 'Mental Health Training, Workshops und Beratung für Ihr betriebliches Gesundheitsmanagement. Psychische Gesundheit am Arbeitsplatz stärken, Krisen früh erkennen und Ihre Mitarbeitenden wirksam unterstützen.',
  	"hero_eyebrow" varchar DEFAULT 'FÜR UNTERNEHMEN',
  	"hero_title" varchar DEFAULT 'Mental Health für Unternehmen',
  	"hero_lede" varchar DEFAULT 'Mental Health Training, Workshops und Beratung für Ihr betriebliches Gesundheitsmanagement. Psychische Gesundheit am Arbeitsplatz stärken, Krisen früh erkennen und Ihre Mitarbeitenden wirksam unterstützen.',
  	"challenges_eyebrow" varchar DEFAULT 'HERAUSFORDERUNGEN',
  	"challenges_title" varchar DEFAULT 'Psychische Gesundheit am Arbeitsplatz',
  	"challenges_intro" varchar DEFAULT 'Psychische Erkrankungen gehören inzwischen zu den häufigsten Gründen für Arbeitsunfähigkeit. Als Unternehmen können Sie aktiv gegensteuern.',
  	"challenges_solution_label" varchar DEFAULT 'Lösung:',
  	"mhfa_eyebrow" varchar DEFAULT 'MENTAL HEALTH WORKSHOP',
  	"mhfa_title" varchar DEFAULT 'Mental Health First Aid Kurs für Unternehmen',
  	"mhfa_intro" varchar DEFAULT 'Erste Hilfe für die psychische Gesundheit. Sensibilisierung, Früherkennung und sichere Handlungsschritte für Ihre Mitarbeitenden und Führungskräfte. Als Mental Health Training in Präsenz oder online.',
  	"mhfa_link_label" varchar DEFAULT 'Zum Kursangebot',
  	"mhfa_link_href" varchar DEFAULT '#kursangebot',
  	"audiences_eyebrow" varchar DEFAULT 'ZIELGRUPPEN',
  	"audiences_title" varchar DEFAULT 'Für wen sind unsere Mental Health Angebote?',
  	"audiences_intro" varchar DEFAULT 'Unsere Workshops und Trainings richten sich an alle, die in ihrem Unternehmen Verantwortung für Menschen tragen.',
  	"collaboration_eyebrow" varchar DEFAULT 'ZUSAMMENARBEIT',
  	"collaboration_title" varchar DEFAULT 'So arbeiten wir zusammen',
  	"collaboration_intro" varchar DEFAULT 'Von der ersten Anfrage bis zur Durchführung in drei Schritten.',
  	"course_title" varchar DEFAULT 'Mental Health Workshops für Unternehmen',
  	"course_intro" varchar DEFAULT 'Mental First Aid Kurs, Burnout Prävention und Stress Management Training für Ihre Mitarbeitenden und Führungskräfte. In Präsenz oder online, flexibel anpassbar an Ihr Unternehmen.',
  	"course_goal_eyebrow" varchar DEFAULT 'ZIEL DES KURSES',
  	"course_goal_title" varchar DEFAULT 'Mental Health Training: Psychische Krisen erkennen und handeln',
  	"course_goal_intro" varchar DEFAULT 'Der Mental First Aid Kurs richtet sich an alle Mitarbeitenden, die in ihrem Alltag mit Menschen zu tun haben. Von Kolleg:innen über Führungskräfte bis hin zu Lehrenden, Sozialarbeitenden und weiteren Berufsgruppen. Keine Vorbildung nötig, Unterrichtssprache ist Deutsch, weitere Sprachen auf Anfrage.',
  	"course_contents_eyebrow" varchar DEFAULT 'KURSINHALTE',
  	"course_contents_title" varchar DEFAULT 'Inhalte des Mental Health Workshops',
  	"course_contents_intro" varchar DEFAULT 'Der Kurs verbindet Theorie und Praxis. Ihre Mitarbeitenden erhalten praktische Werkzeuge und das nötige Vertrauen, um in psychischen Notlagen angemessen und sicher handeln zu können.',
  	"formats_eyebrow" varchar DEFAULT 'KURSFORMATE',
  	"formats_title" varchar DEFAULT 'Mental First Aid Kurs: Formate und Preise',
  	"formats_intro" varchar DEFAULT 'Flexibel anpassbar an die Bedürfnisse Ihres Unternehmens. In Präsenz oder online.',
  	"organisation_eyebrow" varchar DEFAULT 'ORGANISATION',
  	"organisation_title" varchar DEFAULT 'Ablauf und Durchführung',
  	"organisation_intro" varchar DEFAULT 'Die Kurszeiten sind flexibel an die Bedürfnisse Ihres Unternehmens anpassbar.',
  	"faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"faq_title" varchar DEFAULT 'Fragen zum Mental Health Workshop',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ueber_mich_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "ueber_mich_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "ueber_mich_adhs_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "ueber_mich_adhs_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "ueber_mich_qualifications_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "ueber_mich_work_style_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "ueber_mich" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar DEFAULT 'Über mich: Meike Schumann, Therapeutin online',
  	"meta_description" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.',
  	"hero_eyebrow" varchar DEFAULT 'ÜBER MICH',
  	"hero_title" varchar DEFAULT 'Über Meike Schumann',
  	"hero_lede" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.',
  	"story_eyebrow" varchar DEFAULT 'MEINE GESCHICHTE',
  	"story_title" varchar DEFAULT 'Vom Funktionieren zur echten Veränderung',
  	"adhs_eyebrow" varchar DEFAULT 'WARUM ICH ADHS VERSTEHE',
  	"adhs_title" varchar DEFAULT 'Meine eigene ADHS Diagnose mit 52',
  	"adhs_quote" varchar DEFAULT 'Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?" und wie befreiend es sein kann, sich endlich zu verstehen.',
  	"adhs_name" varchar DEFAULT 'Meike Schumann',
  	"adhs_sub" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching.',
  	"qualifications_eyebrow" varchar DEFAULT 'WOBEI ICH DIR HELFE',
  	"qualifications_title" varchar DEFAULT 'Online Therapie bei Depression, Angst, Burnout und Selbstzweifeln',
  	"qualifications_intro" varchar DEFAULT 'Mit Kognitiver Verhaltenstherapie online und Coaching begleite ich dich bei den Themen, die dein Leben gerade belasten.',
  	"work_style_eyebrow" varchar DEFAULT 'SO ARBEITE ICH',
  	"work_style_title" varchar DEFAULT 'Therapeutin online: So arbeite ich',
  	"work_style_intro" varchar DEFAULT 'Als Heilpraktikerin für Psychotherapie online arbeite ich flexibel, evidenzbasiert und individuell auf dich abgestimmt.',
  	"languages_eyebrow" varchar DEFAULT 'SPRACHEN',
  	"languages_text" varchar DEFAULT 'Ich arbeite auf Deutsch und Englisch. Alle Sitzungen, ob Therapie, Coaching oder Diagnostik, sind in beiden Sprachen möglich.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "termin_buchen_page_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "termin_buchen_page_start_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "termin_buchen" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"page_title" varchar DEFAULT 'Termin buchen: Kostenloses Erstgespräch Psychotherapie online',
  	"page_eyebrow" varchar DEFAULT 'TERMIN BUCHEN',
  	"page_h1" varchar DEFAULT 'Termin für Online Therapie & Coaching buchen',
  	"page_lede" varchar DEFAULT 'Therapie und Coaching für Privatpersonen. Mental Health Training für Unternehmen. Schnelle Termine, keine Wartezeit.',
  	"page_privat_eyebrow" varchar DEFAULT 'FÜR PRIVATPERSONEN',
  	"page_privat_title" varchar DEFAULT 'Psychotherapie online buchen',
  	"page_privat_intro" varchar DEFAULT 'Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.',
  	"page_privat_prices_link_label" varchar DEFAULT 'Preispläne ansehen',
  	"page_privat_prices_link_href" varchar DEFAULT '/online-therapie#kosten',
  	"page_firmen_eyebrow" varchar DEFAULT 'FÜR UNTERNEHMEN UND INSTITUTIONEN',
  	"page_firmen_title" varchar DEFAULT 'Mental Health Training buchen',
  	"page_firmen_intro" varchar DEFAULT 'Mental First Aid Kurse und Coaching für Ihr Unternehmen und Institutionen. Für ein individuelles Angebot nehmen Sie gerne Kontakt auf.',
  	"page_start_eyebrow" varchar DEFAULT 'SO STARTEN WIR',
  	"page_start_title" varchar DEFAULT 'Was passiert im Erstgespräch für Psychotherapie online',
  	"page_start_intro" varchar DEFAULT 'Vom ersten Kontakt bis zum Start der Zusammenarbeit.',
  	"page_hours_title" varchar DEFAULT 'Sprechzeiten',
  	"page_hours_note" varchar DEFAULT 'Flexible Termine: Online per Videocall, passend zu deinem Alltag.',
  	"page_hours_phone_label" varchar DEFAULT 'Telefon',
  	"page_hours_phone_note" varchar DEFAULT 'Bequem von zuhause, über Doctolib. Auf Anfrage auch Präsenz in Hannover/Wedemark oder zeitweise an der Algarve (Portugal).',
  	"page_hours_today" varchar DEFAULT 'Heute',
  	"page_book_eyebrow" varchar DEFAULT 'SERVICE BUCHEN',
  	"page_book_title" varchar DEFAULT 'Datum und Uhrzeit wählen',
  	"page_book_intro" varchar DEFAULT 'Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.',
  	"booking_loading" varchar DEFAULT 'Termine werden geladen …',
  	"booking_slots_title" varchar DEFAULT 'Wunschtermine der nächsten Tage',
  	"booking_evening" varchar DEFAULT 'Abendtermin',
  	"booking_evening_note" varchar DEFAULT 'Termine mit dunkler Unterkante sind Abendtermine ab 18 Uhr.',
  	"booking_chosen" varchar DEFAULT 'Gewählt:',
  	"booking_none_chosen" varchar DEFAULT 'Noch kein Termin gewählt.',
  	"booking_no_slot_needed" varchar DEFAULT 'Für Kurse und Workshops stimmen wir Termin, Format und Umfang gemeinsam ab. Schicken Sie einfach Ihre Anfrage.',
  	"booking_groups_privat" varchar DEFAULT 'Für Privatpersonen',
  	"booking_groups_unternehmen" varchar DEFAULT 'Für Unternehmen',
  	"booking_fields_service" varchar DEFAULT 'Leistung',
  	"booking_fields_name" varchar DEFAULT 'Name',
  	"booking_fields_email" varchar DEFAULT 'E-Mail',
  	"booking_fields_phone" varchar DEFAULT 'Telefon',
  	"booking_optional" varchar DEFAULT '(optional)',
  	"booking_consent" varchar DEFAULT 'Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Terminanfrage verwendet werden.',
  	"booking_privacy_link" varchar DEFAULT 'Datenschutzerklärung',
  	"booking_submit" varchar DEFAULT 'Buchung anfragen',
  	"booking_sending" varchar DEFAULT 'Wird gesendet …',
  	"booking_confirm_note" varchar DEFAULT 'Deine Anfrage ist noch keine feste Buchung: Ich bestätige den Termin innerhalb eines Werktags per E-Mail oder Telefon.',
  	"booking_sent_title" varchar DEFAULT 'Danke, deine Anfrage ist angekommen.',
  	"booking_sent_text" varchar DEFAULT 'Ich melde mich innerhalb eines Werktags per E-Mail oder Telefon und bestätige deinen Termin.',
  	"booking_errors_slot_missing" varchar DEFAULT 'Bitte wähle zuerst einen Wunschtermin.',
  	"booking_errors_slot" varchar DEFAULT 'Dieser Termin ist leider nicht mehr verfügbar. Bitte wähle einen anderen.',
  	"booking_errors_name" varchar DEFAULT 'Bitte gib deinen Namen an.',
  	"booking_errors_email" varchar DEFAULT 'Bitte prüfe deine E-Mail-Adresse.',
  	"booking_errors_phone" varchar DEFAULT 'Bitte prüfe deine Telefonnummer.',
  	"booking_errors_consent" varchar DEFAULT 'Bitte bestätige die Einwilligung.',
  	"booking_errors_service" varchar DEFAULT 'Bitte wähle eine Leistung.',
  	"booking_errors_not_configured" varchar DEFAULT 'Die Anfrage konnte gerade nicht gesendet werden. Bitte schreib mir direkt:',
  	"booking_errors_send_failed" varchar DEFAULT 'Die Anfrage konnte gerade nicht gesendet werden. Bitte schreib mir direkt:',
  	"booking_errors_network" varchar DEFAULT 'Keine Verbindung. Bitte versuche es erneut oder schreib mir direkt:',
  	"picker_title" varchar DEFAULT 'Nächste Termine',
  	"picker_label" varchar DEFAULT 'Kennenlerngespräch',
  	"picker_times" varchar DEFAULT 'Zeiten',
  	"picker_summary" varchar DEFAULT 'Kostenloses Kennenlerngespräch per Videocall.',
  	"picker_cta" varchar DEFAULT 'Termin anfragen',
  	"picker_all" varchar DEFAULT 'Alle Termine',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "termine_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"group" "enum_termine_services_group",
  	"title" varchar,
  	"text" varchar,
  	"duration" varchar,
  	"needs_slot" boolean,
  	"price" varchar
  );
  
  CREATE TABLE "termine_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"day" varchar,
  	"start" varchar,
  	"end" varchar
  );
  
  CREATE TABLE "termine_closed_dates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "termine" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "rechtliches_impressum" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "rechtliches_datenschutz" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "rechtliches" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "bilder" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"lead_src_id" integer,
  	"lead_alt" varchar DEFAULT 'Meike Schumann reißt am Strand die Arme in die Höhe',
  	"hero_src_id" integer,
  	"hero_alt" varchar DEFAULT 'Meike Schumann sitzt lächelnd auf einem Felsen am Strand',
  	"portrait_src_id" integer,
  	"portrait_alt" varchar DEFAULT 'Porträt von Meike Schumann vor einer hellen Wand',
  	"approach_src_id" integer,
  	"approach_alt" varchar DEFAULT 'Meike Schumann steht auf einem Felsen am Meer und blickt in die Ferne',
  	"testimonials_src_id" integer,
  	"testimonials_alt" varchar DEFAULT 'Meike Schumann mit zwei Hunden am Strand',
  	"business_src_id" integer,
  	"business_alt" varchar DEFAULT 'Meike Schumann sitzt auf einer Holzbank',
  	"process_src_id" integer,
  	"process_alt" varchar DEFAULT 'Meike Schumann sitzt lächelnd auf einem Felsen am Strand',
  	"cta_src_id" integer,
  	"cta_alt" varchar DEFAULT '',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_nav" ADD CONSTRAINT "website_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_footer_columns_links" ADD CONSTRAINT "website_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_footer_columns" ADD CONSTRAINT "website_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_footer_legal" ADD CONSTRAINT "website_footer_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_welcome_paragraphs" ADD CONSTRAINT "startseite_welcome_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_adhs_bullets" ADD CONSTRAINT "startseite_adhs_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_benefits_items" ADD CONSTRAINT "startseite_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_services_items" ADD CONSTRAINT "startseite_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_services_groups_items" ADD CONSTRAINT "startseite_services_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite_services_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_services_groups" ADD CONSTRAINT "startseite_services_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_approach_items" ADD CONSTRAINT "startseite_approach_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_process_steps" ADD CONSTRAINT "startseite_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_business_bullets" ADD CONSTRAINT "startseite_business_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_business_stats" ADD CONSTRAINT "startseite_business_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_testimonials_items" ADD CONSTRAINT "startseite_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startseite_cta_band_facts" ADD CONSTRAINT "startseite_cta_band_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startseite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_header_actions" ADD CONSTRAINT "online_therapie_header_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_header_glance_rows" ADD CONSTRAINT "online_therapie_header_glance_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_features" ADD CONSTRAINT "online_therapie_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_hilfe_items" ADD CONSTRAINT "online_therapie_hilfe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_angebot_items" ADD CONSTRAINT "online_therapie_angebot_items_image_src_id_media_id_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "online_therapie_angebot_items" ADD CONSTRAINT "online_therapie_angebot_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_kosten_rows" ADD CONSTRAINT "online_therapie_kosten_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_pakete_groups_rows" ADD CONSTRAINT "online_therapie_pakete_groups_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie_pakete_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_pakete_groups" ADD CONSTRAINT "online_therapie_pakete_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_vorteile_items" ADD CONSTRAINT "online_therapie_vorteile_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_start_steps" ADD CONSTRAINT "online_therapie_start_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "online_therapie_faq_items" ADD CONSTRAINT "online_therapie_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."online_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaltenstherapie_header_actions" ADD CONSTRAINT "verhaltenstherapie_header_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaltenstherapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaltenstherapie_methoden_items" ADD CONSTRAINT "verhaltenstherapie_methoden_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaltenstherapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaltenstherapie_hilfe_items" ADD CONSTRAINT "verhaltenstherapie_hilfe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaltenstherapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaltenstherapie_pakete_items_bullets" ADD CONSTRAINT "verhaltenstherapie_pakete_items_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaltenstherapie_pakete_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaltenstherapie_pakete_items" ADD CONSTRAINT "verhaltenstherapie_pakete_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaltenstherapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaltenstherapie_faq_items" ADD CONSTRAINT "verhaltenstherapie_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaltenstherapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_header_actions" ADD CONSTRAINT "adhs_therapie_header_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_verstehen_paragraphs" ADD CONSTRAINT "adhs_therapie_verstehen_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_ablauf_steps" ADD CONSTRAINT "adhs_therapie_ablauf_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_pakete_items_bullets" ADD CONSTRAINT "adhs_therapie_pakete_items_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie_pakete_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_pakete_items" ADD CONSTRAINT "adhs_therapie_pakete_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_geschichte_paragraphs" ADD CONSTRAINT "adhs_therapie_geschichte_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "adhs_therapie_faq_items" ADD CONSTRAINT "adhs_therapie_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."adhs_therapie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_hero_actions" ADD CONSTRAINT "unternehmen_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_challenges_items" ADD CONSTRAINT "unternehmen_challenges_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_mhfa_bullets" ADD CONSTRAINT "unternehmen_mhfa_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_audiences_items" ADD CONSTRAINT "unternehmen_audiences_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_collaboration_steps" ADD CONSTRAINT "unternehmen_collaboration_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_course_actions" ADD CONSTRAINT "unternehmen_course_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_course_goal_bullets" ADD CONSTRAINT "unternehmen_course_goal_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_course_contents_items" ADD CONSTRAINT "unternehmen_course_contents_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_formats_packages_bullets" ADD CONSTRAINT "unternehmen_formats_packages_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen_formats_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_formats_packages" ADD CONSTRAINT "unternehmen_formats_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_organisation_steps" ADD CONSTRAINT "unternehmen_organisation_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "unternehmen_faq_items" ADD CONSTRAINT "unternehmen_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."unternehmen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ueber_mich_hero_actions" ADD CONSTRAINT "ueber_mich_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ueber_mich"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ueber_mich_story_paragraphs" ADD CONSTRAINT "ueber_mich_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ueber_mich"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ueber_mich_adhs_paragraphs" ADD CONSTRAINT "ueber_mich_adhs_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ueber_mich"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ueber_mich_adhs_facts" ADD CONSTRAINT "ueber_mich_adhs_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ueber_mich"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ueber_mich_qualifications_items" ADD CONSTRAINT "ueber_mich_qualifications_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ueber_mich"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ueber_mich_work_style_items" ADD CONSTRAINT "ueber_mich_work_style_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ueber_mich"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "termin_buchen_page_actions" ADD CONSTRAINT "termin_buchen_page_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."termin_buchen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "termin_buchen_page_start_steps" ADD CONSTRAINT "termin_buchen_page_start_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."termin_buchen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "termine_services" ADD CONSTRAINT "termine_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."termine"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "termine_hours" ADD CONSTRAINT "termine_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."termine"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "termine_closed_dates" ADD CONSTRAINT "termine_closed_dates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."termine"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rechtliches_impressum" ADD CONSTRAINT "rechtliches_impressum_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rechtliches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rechtliches_datenschutz" ADD CONSTRAINT "rechtliches_datenschutz_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rechtliches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_lead_src_id_media_id_fk" FOREIGN KEY ("lead_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_hero_src_id_media_id_fk" FOREIGN KEY ("hero_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_portrait_src_id_media_id_fk" FOREIGN KEY ("portrait_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_approach_src_id_media_id_fk" FOREIGN KEY ("approach_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_testimonials_src_id_media_id_fk" FOREIGN KEY ("testimonials_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_business_src_id_media_id_fk" FOREIGN KEY ("business_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_process_src_id_media_id_fk" FOREIGN KEY ("process_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bilder" ADD CONSTRAINT "bilder_cta_src_id_media_id_fk" FOREIGN KEY ("cta_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "users_username_idx" ON "users" USING btree ("username");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "website_nav_order_idx" ON "website_nav" USING btree ("_order");
  CREATE INDEX "website_nav_parent_id_idx" ON "website_nav" USING btree ("_parent_id");
  CREATE INDEX "website_footer_columns_links_order_idx" ON "website_footer_columns_links" USING btree ("_order");
  CREATE INDEX "website_footer_columns_links_parent_id_idx" ON "website_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "website_footer_columns_order_idx" ON "website_footer_columns" USING btree ("_order");
  CREATE INDEX "website_footer_columns_parent_id_idx" ON "website_footer_columns" USING btree ("_parent_id");
  CREATE INDEX "website_footer_legal_order_idx" ON "website_footer_legal" USING btree ("_order");
  CREATE INDEX "website_footer_legal_parent_id_idx" ON "website_footer_legal" USING btree ("_parent_id");
  CREATE INDEX "startseite_welcome_paragraphs_order_idx" ON "startseite_welcome_paragraphs" USING btree ("_order");
  CREATE INDEX "startseite_welcome_paragraphs_parent_id_idx" ON "startseite_welcome_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "startseite_adhs_bullets_order_idx" ON "startseite_adhs_bullets" USING btree ("_order");
  CREATE INDEX "startseite_adhs_bullets_parent_id_idx" ON "startseite_adhs_bullets" USING btree ("_parent_id");
  CREATE INDEX "startseite_benefits_items_order_idx" ON "startseite_benefits_items" USING btree ("_order");
  CREATE INDEX "startseite_benefits_items_parent_id_idx" ON "startseite_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "startseite_services_items_order_idx" ON "startseite_services_items" USING btree ("_order");
  CREATE INDEX "startseite_services_items_parent_id_idx" ON "startseite_services_items" USING btree ("_parent_id");
  CREATE INDEX "startseite_services_groups_items_order_idx" ON "startseite_services_groups_items" USING btree ("_order");
  CREATE INDEX "startseite_services_groups_items_parent_id_idx" ON "startseite_services_groups_items" USING btree ("_parent_id");
  CREATE INDEX "startseite_services_groups_order_idx" ON "startseite_services_groups" USING btree ("_order");
  CREATE INDEX "startseite_services_groups_parent_id_idx" ON "startseite_services_groups" USING btree ("_parent_id");
  CREATE INDEX "startseite_approach_items_order_idx" ON "startseite_approach_items" USING btree ("_order");
  CREATE INDEX "startseite_approach_items_parent_id_idx" ON "startseite_approach_items" USING btree ("_parent_id");
  CREATE INDEX "startseite_process_steps_order_idx" ON "startseite_process_steps" USING btree ("_order");
  CREATE INDEX "startseite_process_steps_parent_id_idx" ON "startseite_process_steps" USING btree ("_parent_id");
  CREATE INDEX "startseite_business_bullets_order_idx" ON "startseite_business_bullets" USING btree ("_order");
  CREATE INDEX "startseite_business_bullets_parent_id_idx" ON "startseite_business_bullets" USING btree ("_parent_id");
  CREATE INDEX "startseite_business_stats_order_idx" ON "startseite_business_stats" USING btree ("_order");
  CREATE INDEX "startseite_business_stats_parent_id_idx" ON "startseite_business_stats" USING btree ("_parent_id");
  CREATE INDEX "startseite_testimonials_items_order_idx" ON "startseite_testimonials_items" USING btree ("_order");
  CREATE INDEX "startseite_testimonials_items_parent_id_idx" ON "startseite_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "startseite_cta_band_facts_order_idx" ON "startseite_cta_band_facts" USING btree ("_order");
  CREATE INDEX "startseite_cta_band_facts_parent_id_idx" ON "startseite_cta_band_facts" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_header_actions_order_idx" ON "online_therapie_header_actions" USING btree ("_order");
  CREATE INDEX "online_therapie_header_actions_parent_id_idx" ON "online_therapie_header_actions" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_header_glance_rows_order_idx" ON "online_therapie_header_glance_rows" USING btree ("_order");
  CREATE INDEX "online_therapie_header_glance_rows_parent_id_idx" ON "online_therapie_header_glance_rows" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_features_order_idx" ON "online_therapie_features" USING btree ("_order");
  CREATE INDEX "online_therapie_features_parent_id_idx" ON "online_therapie_features" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_hilfe_items_order_idx" ON "online_therapie_hilfe_items" USING btree ("_order");
  CREATE INDEX "online_therapie_hilfe_items_parent_id_idx" ON "online_therapie_hilfe_items" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_angebot_items_order_idx" ON "online_therapie_angebot_items" USING btree ("_order");
  CREATE INDEX "online_therapie_angebot_items_parent_id_idx" ON "online_therapie_angebot_items" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_angebot_items_image_image_src_idx" ON "online_therapie_angebot_items" USING btree ("image_src_id");
  CREATE INDEX "online_therapie_kosten_rows_order_idx" ON "online_therapie_kosten_rows" USING btree ("_order");
  CREATE INDEX "online_therapie_kosten_rows_parent_id_idx" ON "online_therapie_kosten_rows" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_pakete_groups_rows_order_idx" ON "online_therapie_pakete_groups_rows" USING btree ("_order");
  CREATE INDEX "online_therapie_pakete_groups_rows_parent_id_idx" ON "online_therapie_pakete_groups_rows" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_pakete_groups_order_idx" ON "online_therapie_pakete_groups" USING btree ("_order");
  CREATE INDEX "online_therapie_pakete_groups_parent_id_idx" ON "online_therapie_pakete_groups" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_vorteile_items_order_idx" ON "online_therapie_vorteile_items" USING btree ("_order");
  CREATE INDEX "online_therapie_vorteile_items_parent_id_idx" ON "online_therapie_vorteile_items" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_start_steps_order_idx" ON "online_therapie_start_steps" USING btree ("_order");
  CREATE INDEX "online_therapie_start_steps_parent_id_idx" ON "online_therapie_start_steps" USING btree ("_parent_id");
  CREATE INDEX "online_therapie_faq_items_order_idx" ON "online_therapie_faq_items" USING btree ("_order");
  CREATE INDEX "online_therapie_faq_items_parent_id_idx" ON "online_therapie_faq_items" USING btree ("_parent_id");
  CREATE INDEX "verhaltenstherapie_header_actions_order_idx" ON "verhaltenstherapie_header_actions" USING btree ("_order");
  CREATE INDEX "verhaltenstherapie_header_actions_parent_id_idx" ON "verhaltenstherapie_header_actions" USING btree ("_parent_id");
  CREATE INDEX "verhaltenstherapie_methoden_items_order_idx" ON "verhaltenstherapie_methoden_items" USING btree ("_order");
  CREATE INDEX "verhaltenstherapie_methoden_items_parent_id_idx" ON "verhaltenstherapie_methoden_items" USING btree ("_parent_id");
  CREATE INDEX "verhaltenstherapie_hilfe_items_order_idx" ON "verhaltenstherapie_hilfe_items" USING btree ("_order");
  CREATE INDEX "verhaltenstherapie_hilfe_items_parent_id_idx" ON "verhaltenstherapie_hilfe_items" USING btree ("_parent_id");
  CREATE INDEX "verhaltenstherapie_pakete_items_bullets_order_idx" ON "verhaltenstherapie_pakete_items_bullets" USING btree ("_order");
  CREATE INDEX "verhaltenstherapie_pakete_items_bullets_parent_id_idx" ON "verhaltenstherapie_pakete_items_bullets" USING btree ("_parent_id");
  CREATE INDEX "verhaltenstherapie_pakete_items_order_idx" ON "verhaltenstherapie_pakete_items" USING btree ("_order");
  CREATE INDEX "verhaltenstherapie_pakete_items_parent_id_idx" ON "verhaltenstherapie_pakete_items" USING btree ("_parent_id");
  CREATE INDEX "verhaltenstherapie_faq_items_order_idx" ON "verhaltenstherapie_faq_items" USING btree ("_order");
  CREATE INDEX "verhaltenstherapie_faq_items_parent_id_idx" ON "verhaltenstherapie_faq_items" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_header_actions_order_idx" ON "adhs_therapie_header_actions" USING btree ("_order");
  CREATE INDEX "adhs_therapie_header_actions_parent_id_idx" ON "adhs_therapie_header_actions" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_verstehen_paragraphs_order_idx" ON "adhs_therapie_verstehen_paragraphs" USING btree ("_order");
  CREATE INDEX "adhs_therapie_verstehen_paragraphs_parent_id_idx" ON "adhs_therapie_verstehen_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_ablauf_steps_order_idx" ON "adhs_therapie_ablauf_steps" USING btree ("_order");
  CREATE INDEX "adhs_therapie_ablauf_steps_parent_id_idx" ON "adhs_therapie_ablauf_steps" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_pakete_items_bullets_order_idx" ON "adhs_therapie_pakete_items_bullets" USING btree ("_order");
  CREATE INDEX "adhs_therapie_pakete_items_bullets_parent_id_idx" ON "adhs_therapie_pakete_items_bullets" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_pakete_items_order_idx" ON "adhs_therapie_pakete_items" USING btree ("_order");
  CREATE INDEX "adhs_therapie_pakete_items_parent_id_idx" ON "adhs_therapie_pakete_items" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_geschichte_paragraphs_order_idx" ON "adhs_therapie_geschichte_paragraphs" USING btree ("_order");
  CREATE INDEX "adhs_therapie_geschichte_paragraphs_parent_id_idx" ON "adhs_therapie_geschichte_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "adhs_therapie_faq_items_order_idx" ON "adhs_therapie_faq_items" USING btree ("_order");
  CREATE INDEX "adhs_therapie_faq_items_parent_id_idx" ON "adhs_therapie_faq_items" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_hero_actions_order_idx" ON "unternehmen_hero_actions" USING btree ("_order");
  CREATE INDEX "unternehmen_hero_actions_parent_id_idx" ON "unternehmen_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_challenges_items_order_idx" ON "unternehmen_challenges_items" USING btree ("_order");
  CREATE INDEX "unternehmen_challenges_items_parent_id_idx" ON "unternehmen_challenges_items" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_mhfa_bullets_order_idx" ON "unternehmen_mhfa_bullets" USING btree ("_order");
  CREATE INDEX "unternehmen_mhfa_bullets_parent_id_idx" ON "unternehmen_mhfa_bullets" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_audiences_items_order_idx" ON "unternehmen_audiences_items" USING btree ("_order");
  CREATE INDEX "unternehmen_audiences_items_parent_id_idx" ON "unternehmen_audiences_items" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_collaboration_steps_order_idx" ON "unternehmen_collaboration_steps" USING btree ("_order");
  CREATE INDEX "unternehmen_collaboration_steps_parent_id_idx" ON "unternehmen_collaboration_steps" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_course_actions_order_idx" ON "unternehmen_course_actions" USING btree ("_order");
  CREATE INDEX "unternehmen_course_actions_parent_id_idx" ON "unternehmen_course_actions" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_course_goal_bullets_order_idx" ON "unternehmen_course_goal_bullets" USING btree ("_order");
  CREATE INDEX "unternehmen_course_goal_bullets_parent_id_idx" ON "unternehmen_course_goal_bullets" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_course_contents_items_order_idx" ON "unternehmen_course_contents_items" USING btree ("_order");
  CREATE INDEX "unternehmen_course_contents_items_parent_id_idx" ON "unternehmen_course_contents_items" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_formats_packages_bullets_order_idx" ON "unternehmen_formats_packages_bullets" USING btree ("_order");
  CREATE INDEX "unternehmen_formats_packages_bullets_parent_id_idx" ON "unternehmen_formats_packages_bullets" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_formats_packages_order_idx" ON "unternehmen_formats_packages" USING btree ("_order");
  CREATE INDEX "unternehmen_formats_packages_parent_id_idx" ON "unternehmen_formats_packages" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_organisation_steps_order_idx" ON "unternehmen_organisation_steps" USING btree ("_order");
  CREATE INDEX "unternehmen_organisation_steps_parent_id_idx" ON "unternehmen_organisation_steps" USING btree ("_parent_id");
  CREATE INDEX "unternehmen_faq_items_order_idx" ON "unternehmen_faq_items" USING btree ("_order");
  CREATE INDEX "unternehmen_faq_items_parent_id_idx" ON "unternehmen_faq_items" USING btree ("_parent_id");
  CREATE INDEX "ueber_mich_hero_actions_order_idx" ON "ueber_mich_hero_actions" USING btree ("_order");
  CREATE INDEX "ueber_mich_hero_actions_parent_id_idx" ON "ueber_mich_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "ueber_mich_story_paragraphs_order_idx" ON "ueber_mich_story_paragraphs" USING btree ("_order");
  CREATE INDEX "ueber_mich_story_paragraphs_parent_id_idx" ON "ueber_mich_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "ueber_mich_adhs_paragraphs_order_idx" ON "ueber_mich_adhs_paragraphs" USING btree ("_order");
  CREATE INDEX "ueber_mich_adhs_paragraphs_parent_id_idx" ON "ueber_mich_adhs_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "ueber_mich_adhs_facts_order_idx" ON "ueber_mich_adhs_facts" USING btree ("_order");
  CREATE INDEX "ueber_mich_adhs_facts_parent_id_idx" ON "ueber_mich_adhs_facts" USING btree ("_parent_id");
  CREATE INDEX "ueber_mich_qualifications_items_order_idx" ON "ueber_mich_qualifications_items" USING btree ("_order");
  CREATE INDEX "ueber_mich_qualifications_items_parent_id_idx" ON "ueber_mich_qualifications_items" USING btree ("_parent_id");
  CREATE INDEX "ueber_mich_work_style_items_order_idx" ON "ueber_mich_work_style_items" USING btree ("_order");
  CREATE INDEX "ueber_mich_work_style_items_parent_id_idx" ON "ueber_mich_work_style_items" USING btree ("_parent_id");
  CREATE INDEX "termin_buchen_page_actions_order_idx" ON "termin_buchen_page_actions" USING btree ("_order");
  CREATE INDEX "termin_buchen_page_actions_parent_id_idx" ON "termin_buchen_page_actions" USING btree ("_parent_id");
  CREATE INDEX "termin_buchen_page_start_steps_order_idx" ON "termin_buchen_page_start_steps" USING btree ("_order");
  CREATE INDEX "termin_buchen_page_start_steps_parent_id_idx" ON "termin_buchen_page_start_steps" USING btree ("_parent_id");
  CREATE INDEX "termine_services_order_idx" ON "termine_services" USING btree ("_order");
  CREATE INDEX "termine_services_parent_id_idx" ON "termine_services" USING btree ("_parent_id");
  CREATE INDEX "termine_hours_order_idx" ON "termine_hours" USING btree ("_order");
  CREATE INDEX "termine_hours_parent_id_idx" ON "termine_hours" USING btree ("_parent_id");
  CREATE INDEX "termine_closed_dates_order_idx" ON "termine_closed_dates" USING btree ("_order");
  CREATE INDEX "termine_closed_dates_parent_id_idx" ON "termine_closed_dates" USING btree ("_parent_id");
  CREATE INDEX "rechtliches_impressum_order_idx" ON "rechtliches_impressum" USING btree ("_order");
  CREATE INDEX "rechtliches_impressum_parent_id_idx" ON "rechtliches_impressum" USING btree ("_parent_id");
  CREATE INDEX "rechtliches_datenschutz_order_idx" ON "rechtliches_datenschutz" USING btree ("_order");
  CREATE INDEX "rechtliches_datenschutz_parent_id_idx" ON "rechtliches_datenschutz" USING btree ("_parent_id");
  CREATE INDEX "bilder_lead_lead_src_idx" ON "bilder" USING btree ("lead_src_id");
  CREATE INDEX "bilder_hero_hero_src_idx" ON "bilder" USING btree ("hero_src_id");
  CREATE INDEX "bilder_portrait_portrait_src_idx" ON "bilder" USING btree ("portrait_src_id");
  CREATE INDEX "bilder_approach_approach_src_idx" ON "bilder" USING btree ("approach_src_id");
  CREATE INDEX "bilder_testimonials_testimonials_src_idx" ON "bilder" USING btree ("testimonials_src_id");
  CREATE INDEX "bilder_business_business_src_idx" ON "bilder" USING btree ("business_src_id");
  CREATE INDEX "bilder_process_process_src_idx" ON "bilder" USING btree ("process_src_id");
  CREATE INDEX "bilder_cta_cta_src_idx" ON "bilder" USING btree ("cta_src_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "media" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "website_nav" CASCADE;
  DROP TABLE "website_footer_columns_links" CASCADE;
  DROP TABLE "website_footer_columns" CASCADE;
  DROP TABLE "website_footer_legal" CASCADE;
  DROP TABLE "website" CASCADE;
  DROP TABLE "startseite_welcome_paragraphs" CASCADE;
  DROP TABLE "startseite_adhs_bullets" CASCADE;
  DROP TABLE "startseite_benefits_items" CASCADE;
  DROP TABLE "startseite_services_items" CASCADE;
  DROP TABLE "startseite_services_groups_items" CASCADE;
  DROP TABLE "startseite_services_groups" CASCADE;
  DROP TABLE "startseite_approach_items" CASCADE;
  DROP TABLE "startseite_process_steps" CASCADE;
  DROP TABLE "startseite_business_bullets" CASCADE;
  DROP TABLE "startseite_business_stats" CASCADE;
  DROP TABLE "startseite_testimonials_items" CASCADE;
  DROP TABLE "startseite_cta_band_facts" CASCADE;
  DROP TABLE "startseite" CASCADE;
  DROP TABLE "online_therapie_header_actions" CASCADE;
  DROP TABLE "online_therapie_header_glance_rows" CASCADE;
  DROP TABLE "online_therapie_features" CASCADE;
  DROP TABLE "online_therapie_hilfe_items" CASCADE;
  DROP TABLE "online_therapie_angebot_items" CASCADE;
  DROP TABLE "online_therapie_kosten_rows" CASCADE;
  DROP TABLE "online_therapie_pakete_groups_rows" CASCADE;
  DROP TABLE "online_therapie_pakete_groups" CASCADE;
  DROP TABLE "online_therapie_vorteile_items" CASCADE;
  DROP TABLE "online_therapie_start_steps" CASCADE;
  DROP TABLE "online_therapie_faq_items" CASCADE;
  DROP TABLE "online_therapie" CASCADE;
  DROP TABLE "verhaltenstherapie_header_actions" CASCADE;
  DROP TABLE "verhaltenstherapie_methoden_items" CASCADE;
  DROP TABLE "verhaltenstherapie_hilfe_items" CASCADE;
  DROP TABLE "verhaltenstherapie_pakete_items_bullets" CASCADE;
  DROP TABLE "verhaltenstherapie_pakete_items" CASCADE;
  DROP TABLE "verhaltenstherapie_faq_items" CASCADE;
  DROP TABLE "verhaltenstherapie" CASCADE;
  DROP TABLE "adhs_therapie_header_actions" CASCADE;
  DROP TABLE "adhs_therapie_verstehen_paragraphs" CASCADE;
  DROP TABLE "adhs_therapie_ablauf_steps" CASCADE;
  DROP TABLE "adhs_therapie_pakete_items_bullets" CASCADE;
  DROP TABLE "adhs_therapie_pakete_items" CASCADE;
  DROP TABLE "adhs_therapie_geschichte_paragraphs" CASCADE;
  DROP TABLE "adhs_therapie_faq_items" CASCADE;
  DROP TABLE "adhs_therapie" CASCADE;
  DROP TABLE "unternehmen_hero_actions" CASCADE;
  DROP TABLE "unternehmen_challenges_items" CASCADE;
  DROP TABLE "unternehmen_mhfa_bullets" CASCADE;
  DROP TABLE "unternehmen_audiences_items" CASCADE;
  DROP TABLE "unternehmen_collaboration_steps" CASCADE;
  DROP TABLE "unternehmen_course_actions" CASCADE;
  DROP TABLE "unternehmen_course_goal_bullets" CASCADE;
  DROP TABLE "unternehmen_course_contents_items" CASCADE;
  DROP TABLE "unternehmen_formats_packages_bullets" CASCADE;
  DROP TABLE "unternehmen_formats_packages" CASCADE;
  DROP TABLE "unternehmen_organisation_steps" CASCADE;
  DROP TABLE "unternehmen_faq_items" CASCADE;
  DROP TABLE "unternehmen" CASCADE;
  DROP TABLE "ueber_mich_hero_actions" CASCADE;
  DROP TABLE "ueber_mich_story_paragraphs" CASCADE;
  DROP TABLE "ueber_mich_adhs_paragraphs" CASCADE;
  DROP TABLE "ueber_mich_adhs_facts" CASCADE;
  DROP TABLE "ueber_mich_qualifications_items" CASCADE;
  DROP TABLE "ueber_mich_work_style_items" CASCADE;
  DROP TABLE "ueber_mich" CASCADE;
  DROP TABLE "termin_buchen_page_actions" CASCADE;
  DROP TABLE "termin_buchen_page_start_steps" CASCADE;
  DROP TABLE "termin_buchen" CASCADE;
  DROP TABLE "termine_services" CASCADE;
  DROP TABLE "termine_hours" CASCADE;
  DROP TABLE "termine_closed_dates" CASCADE;
  DROP TABLE "termine" CASCADE;
  DROP TABLE "rechtliches_impressum" CASCADE;
  DROP TABLE "rechtliches_datenschutz" CASCADE;
  DROP TABLE "rechtliches" CASCADE;
  DROP TABLE "bilder" CASCADE;
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_termine_services_group";`)
}

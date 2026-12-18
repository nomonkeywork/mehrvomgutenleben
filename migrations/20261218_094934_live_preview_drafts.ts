import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_website_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__website_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_startseite_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__startseite_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_online_therapie_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__online_therapie_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_verhaltenstherapie_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__verhaltenstherapie_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_adhs_therapie_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__adhs_therapie_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_unternehmen_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__unternehmen_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_ueber_mich_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ueber_mich_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_termin_buchen_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__termin_buchen_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_termine_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__termine_v_version_services_group" AS ENUM('privat', 'unternehmen');
  CREATE TYPE "public"."enum__termine_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_rechtliches_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__rechtliches_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_bilder_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__bilder_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "_website_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_website_v_version_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_website_v_version_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_website_v_version_footer_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_website_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_site_title" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS-Diagnostik und Coaching',
  	"version_site_brand" varchar DEFAULT 'Mehr vom guten Leben',
  	"version_site_person" varchar DEFAULT 'Meike Schumann',
  	"version_site_tagline" varchar DEFAULT 'Online Psychotherapie für Privatpersonen und Unternehmen',
  	"version_site_description" varchar DEFAULT 'Meike Schumann – Heilpraktikerin für Psychotherapie, ADHS-Diagnostik & Coaching. Online und in Präsenz, auf Deutsch und Englisch.',
  	"version_site_cta_label" varchar DEFAULT 'Kostenloses Erstgespräch*',
  	"version_site_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"version_site_cta_note" varchar DEFAULT '*10 minütiges, kostenloses Erstgespräch',
  	"version_nav_cta_label" varchar DEFAULT 'Termin buchen',
  	"version_nav_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"version_phone_label" varchar DEFAULT '+49(0) 151 287 798 01',
  	"version_phone_href" varchar DEFAULT 'tel:+4915128779801',
  	"version_email_label" varchar DEFAULT 'E-Mail schreiben',
  	"version_email_href" varchar DEFAULT 'mailto:meike.schumann@mehrvomgutenleben.de',
  	"version_footer_copyright" varchar DEFAULT '© 2026 Meike Schumann',
  	"version__status" "enum__website_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_startseite_v_version_welcome_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_adhs_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_services_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_services_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_approach_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_business_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_business_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"sub" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v_version_cta_band_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startseite_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_eyebrow" varchar DEFAULT 'ADHS im Erwachsenenalter',
  	"version_hero_headline" varchar DEFAULT '„Zu sensibel, zu viel, zu bunt, zu anders"',
  	"version_hero_sub" varchar DEFAULT '- und endlich verstehen, warum.',
  	"version_hero_cta_label" varchar DEFAULT 'Kostenloses Kennenlerngespräch',
  	"version_hero_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"version_hero_secondary_label" varchar DEFAULT 'Mehr über mich',
  	"version_hero_secondary_href" varchar DEFAULT '/ueber-mich',
  	"version_welcome_eyebrow" varchar DEFAULT 'WILLKOMMEN',
  	"version_welcome_title" varchar DEFAULT 'Ich bin Meike Schumann',
  	"version_welcome_lead" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, systemischer Coach, ADHS-Expertin und selbst betroffen.',
  	"version_adhs_eyebrow" varchar DEFAULT 'ADHS im Erwachsenenalter',
  	"version_adhs_title" varchar DEFAULT 'ADHS Diagnostik und Therapie online',
  	"version_adhs_intro" varchar DEFAULT 'Viele Erwachsene und junge Erwachsene erleben seit Jahren innere Unruhe, Konzentrationsprobleme oder emotionale Achterbahnfahrten ohne zu wissen, dass dahinter eine ADHS stehen kann. Besonders Frauen werden oft erst spät diagnostiziert.',
  	"version_adhs_link_label" varchar DEFAULT 'Mehr erfahren',
  	"version_adhs_link_href" varchar DEFAULT '/online-therapie/adhs-therapie',
  	"version_benefits_eyebrow" varchar DEFAULT 'ADHS im Erwachsenenalter',
  	"version_benefits_title" varchar DEFAULT 'ADHS Diagnostik und Therapie online',
  	"version_benefits_intro" varchar DEFAULT 'Viele Erwachsene und junge Erwachsene erleben seit Jahren innere Unruhe, Konzentrationsprobleme oder emotionale Achterbahnfahrten ohne zu wissen, dass dahinter eine ADHS stehen kann. Besonders Frauen werden oft erst spät diagnostiziert.',
  	"version_services_eyebrow" varchar DEFAULT 'THERAPIE & COACHING',
  	"version_services_title" varchar DEFAULT 'Online Therapie bei ADHS, Angst, Depression und Burnout',
  	"version_services_intro" varchar DEFAULT 'Ich begleite dich bei ADHS, Ängsten, Depressionen, innerer Unruhe, Krisen oder wenn du dich neu sortieren möchtest.',
  	"version_services_link_label" varchar DEFAULT 'Alle Therapie Angebote ansehen',
  	"version_services_link_href" varchar DEFAULT '/online-therapie',
  	"version_approach_eyebrow" varchar DEFAULT 'MEIN ANSATZ',
  	"version_approach_title" varchar DEFAULT 'Verhaltenstherapie online und Systemisches Coaching',
  	"version_approach_intro" varchar DEFAULT 'Mein Ansatz verbindet verschiedene Methoden, die ich individuell auf dich abstimme. Mir ist wichtig, dass du nicht nur verstehst, warum es dir so geht, sondern konkrete, alltagstaugliche Schritte findest.',
  	"version_approach_link_label" varchar DEFAULT 'Mehr erfahren',
  	"version_approach_link_href" varchar DEFAULT '/online-therapie/verhaltenstherapie',
  	"version_process_eyebrow" varchar DEFAULT 'SO FUNKTIONIERT ES',
  	"version_process_title" varchar DEFAULT 'Psychotherapie online: So starten wir',
  	"version_process_intro" varchar DEFAULT 'Vom ersten Kontakt bis zur Zusammenarbeit, einfach und unkompliziert.',
  	"version_business_eyebrow" varchar DEFAULT 'FÜR UNTERNEHMEN',
  	"version_business_title" varchar DEFAULT 'Mental Health First Aid',
  	"version_business_intro" varchar DEFAULT 'Erste Hilfe für die psychische Gesundheit im Unternehmen. Sensibilisierung, Früherkennung und sichere Handlungsschritte für Ihre Mitarbeitenden und Führungskräfte.',
  	"version_business_link_label" varchar DEFAULT 'Zum Kursangebot',
  	"version_business_link_href" varchar DEFAULT '/unternehmen#kursangebot',
  	"version_testimonials_eyebrow" varchar DEFAULT 'STIMMEN',
  	"version_testimonials_title" varchar DEFAULT 'Was Klient:innen sagen',
  	"version_cta_band_eyebrow" varchar DEFAULT 'BEREIT?',
  	"version_cta_band_title" varchar DEFAULT 'Kostenloses Kennenlerngespräch',
  	"version_cta_band_intro" varchar DEFAULT 'Bevor wir miteinander arbeiten, biete ich dir ein kurzes, unverbindliches Kennenlerngespräch per Videocall an.',
  	"version_cta_band_cta_label" varchar DEFAULT 'Kostenloses Erstgespräch*',
  	"version_cta_band_cta_href" varchar DEFAULT '/termin-buchen#buchen',
  	"version_cta_band_note" varchar DEFAULT '*10 minütiges, kostenloses Erstgespräch',
  	"version__status" "enum__startseite_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_online_therapie_v_version_header_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_header_glance_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_hilfe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_angebot_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_src_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_kosten_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"book" varchar,
  	"note" varchar,
  	"price" varchar,
  	"duration" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_pakete_groups_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"book" varchar,
  	"price" varchar,
  	"duration" varchar,
  	"sessions" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_pakete_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_vorteile_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_start_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v_version_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_online_therapie_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_meta_title" varchar DEFAULT 'Online Therapie bei ADHS, Depression, Angst und Burnout',
  	"version_meta_description" varchar DEFAULT 'Schnelle Hilfe ohne Wartezeit. Kognitive Verhaltenstherapie, Systemisches Coaching und ADHS Diagnostik als Online-Psychotherapie. Auf Deutsch und Englisch, per Videocall.',
  	"version_header_eyebrow" varchar DEFAULT 'PSYCHOTHERAPIE ALS SELBSTZAHLER',
  	"version_header_title" varchar DEFAULT 'Online-Therapie bei ADHS, Depression, Angst und Burnout',
  	"version_header_lede" varchar DEFAULT 'Schnelle Hilfe ohne Wartezeit. Kognitive Verhaltenstherapie, Systemisches Coaching und ADHS Diagnostik als Online-Psychotherapie. Auf Deutsch und Englisch, per Videocall.',
  	"version_header_glance_title" varchar DEFAULT 'Preise',
  	"version_hilfe_eyebrow" varchar DEFAULT 'ONLINE PSYCHOTHERAPIE',
  	"version_hilfe_title" varchar DEFAULT 'Wobei ich dir helfen kann',
  	"version_hilfe_intro" varchar DEFAULT 'Ich begleite dich online bei ADHS, Ängsten, Depression, Burnout und in Lebenskrisen. Klar, strukturiert und mit Methoden, die in deinem Alltag funktionieren.',
  	"version_angebot_eyebrow" varchar DEFAULT 'MEIN ANGEBOT',
  	"version_angebot_title" varchar DEFAULT 'Online-Therapie und Coaching',
  	"version_angebot_intro" varchar DEFAULT 'Zwei Schwerpunkte, ein Ziel: dass du dich verstehst, neue Wege findest und konkrete Veränderung in deinem Alltag erlebst.',
  	"version_kosten_eyebrow" varchar DEFAULT 'FÜR PRIVATPERSONEN',
  	"version_kosten_title" varchar DEFAULT 'Psychotherapie online buchen',
  	"version_kosten_intro" varchar DEFAULT 'Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.',
  	"version_pakete_eyebrow" varchar DEFAULT 'PAKETE FÜR PRIVATPERSONEN',
  	"version_pakete_title" varchar DEFAULT 'Online Therapie Pakete für ADHS, Coaching und Verhaltenstherapie',
  	"version_pakete_intro" varchar DEFAULT 'Strukturierte Begleitung in Paketen mit 5, 8 oder 12 Sitzungen. Alle Pakete starten mit einer 90 Minuten Erstanamnese.',
  	"version_vorteile_eyebrow" varchar DEFAULT 'PSYCHOTHERAPIE ALS SELBSTZAHLER',
  	"version_vorteile_title" varchar DEFAULT 'Deine Vorteile als Selbstzahlerin',
  	"version_vorteile_intro" varchar DEFAULT 'Ich arbeite in einer Privatpraxis ohne Kassenzulassung. Die Kosten sind von dir selbst zu tragen. Einige private Versicherungen erstatten Heilpraktikerleistungen ganz oder teilweise.',
  	"version_start_eyebrow" varchar DEFAULT 'SO STARTEN WIR',
  	"version_start_title" varchar DEFAULT 'Dein Weg zur Online-Therapie',
  	"version_start_intro" varchar DEFAULT 'Vom Erstgespräch bis zur Begleitung. Einfach, transparent und auf dich abgestimmt.',
  	"version_faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"version_faq_title" varchar DEFAULT 'Fragen zur Online-Therapie',
  	"version__status" "enum__online_therapie_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_verhaltenstherapie_v_version_header_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaltenstherapie_v_version_methoden_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaltenstherapie_v_version_hilfe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaltenstherapie_v_version_pakete_items_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaltenstherapie_v_version_pakete_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"name" varchar,
  	"price" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaltenstherapie_v_version_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaltenstherapie_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_meta_title" varchar DEFAULT 'Verhaltenstherapie online: KVT, Systemisches Coaching, Life Coaching',
  	"version_meta_description" varchar DEFAULT 'Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching bei Depression, Angst, Burnout und Lebenskrisen. Evidenzbasiert, alltagstauglich und individuell auf dich abgestimmt. Online per Videocall, auf Deutsch und Englisch.',
  	"version_header_eyebrow" varchar DEFAULT 'ONLINE PSYCHOTHERAPIE',
  	"version_header_title" varchar DEFAULT 'Verhaltenstherapie und Coaching online',
  	"version_header_lede" varchar DEFAULT 'Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching bei Depression, Angst, Burnout und Lebenskrisen. Evidenzbasiert, alltagstauglich und individuell auf dich abgestimmt. Online per Videocall, auf Deutsch und Englisch.',
  	"version_methoden_eyebrow" varchar DEFAULT 'MEINE METHODEN',
  	"version_methoden_title" varchar DEFAULT 'Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching',
  	"version_methoden_intro" varchar DEFAULT 'Drei Ansätze, die ich individuell auf dich abstimme. Je nachdem, was du gerade brauchst, verbinden wir therapeutische Tiefe mit praktischem Coaching.',
  	"version_hilfe_eyebrow" varchar DEFAULT 'WOBEI ICH DIR HELFE',
  	"version_hilfe_title" varchar DEFAULT 'Online Therapie bei Depression, Angst, Burnout und Selbstzweifeln',
  	"version_hilfe_intro" varchar DEFAULT 'Mit Kognitiver Verhaltenstherapie online und Coaching begleite ich dich bei den Themen, die dein Leben gerade belasten.',
  	"version_pakete_eyebrow" varchar DEFAULT 'KVT Pakete',
  	"version_pakete_title" varchar DEFAULT 'Verhaltenstherapie online: Pakete für Therapie und Coaching',
  	"version_pakete_intro" varchar DEFAULT 'Wähle das Paket, das zu deiner Situation passt. Alle Pakete beginnen mit einer ausführlichen Erstanamnese.',
  	"version_faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"version_faq_title" varchar DEFAULT 'Fragen zur Online-Therapie',
  	"version__status" "enum__verhaltenstherapie_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_adhs_therapie_v_version_header_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v_version_verstehen_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v_version_ablauf_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v_version_pakete_items_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v_version_pakete_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"name" varchar,
  	"price" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v_version_geschichte_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v_version_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_adhs_therapie_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_meta_title" varchar DEFAULT 'ADHS Therapie online: Diagnostik, KVT und Strategien für Erwachsene',
  	"version_meta_description" varchar DEFAULT 'Diagnostik, Kognitive Verhaltenstherapie und alltagstaugliche Strategien für Erwachsene und junge Erwachsene. Online per Videocall, auf Deutsch und Englisch.',
  	"version_header_eyebrow" varchar DEFAULT 'ADHS IM ERWACHSENENALTER',
  	"version_header_title" varchar DEFAULT 'ADHS-Therapie online',
  	"version_header_lede" varchar DEFAULT 'Diagnostik, Kognitive Verhaltenstherapie und alltagstaugliche Strategien für Erwachsene und junge Erwachsene. Online per Videocall, auf Deutsch und Englisch.',
  	"version_verstehen_eyebrow" varchar DEFAULT 'ADHS IM ERWACHSENENALTER',
  	"version_verstehen_title" varchar DEFAULT 'ADHS erkennen und verstehen',
  	"version_ablauf_eyebrow" varchar DEFAULT 'ABLAUF',
  	"version_ablauf_title" varchar DEFAULT 'So läuft die ADHS-Diagnostik bei mir ab',
  	"version_ablauf_intro" varchar DEFAULT 'Der genaue Ablauf kann je nach Situation leicht variieren; typischerweise sieht er so aus:',
  	"version_pakete_eyebrow" varchar DEFAULT 'ADHS Pakete',
  	"version_pakete_title" varchar DEFAULT 'Strukturierte Begleitung für deinen Weg',
  	"version_pakete_intro" varchar DEFAULT 'Wähle das Paket, das zu deiner Situation passt. Alle Pakete beginnen mit einer ausführlichen Anamnese.',
  	"version_geschichte_eyebrow" varchar DEFAULT 'WARUM ICH ADHS VERSTEHE',
  	"version_geschichte_title" varchar DEFAULT 'Meine eigene ADHS-Diagnose kam spät',
  	"version_faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"version_faq_title" varchar DEFAULT 'Fragen zur ADHS-Diagnostik',
  	"version__status" "enum__adhs_therapie_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_unternehmen_v_version_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_challenges_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"solution" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_mhfa_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_audiences_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_collaboration_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_course_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_course_goal_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_course_contents_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_formats_packages_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_formats_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"name" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_organisation_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v_version_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_unternehmen_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_meta_title" varchar DEFAULT 'Mental Health für Unternehmen: Workshops und Training',
  	"version_meta_description" varchar DEFAULT 'Mental Health Training, Workshops und Beratung für Ihr betriebliches Gesundheitsmanagement. Psychische Gesundheit am Arbeitsplatz stärken, Krisen früh erkennen und Ihre Mitarbeitenden wirksam unterstützen.',
  	"version_hero_eyebrow" varchar DEFAULT 'FÜR UNTERNEHMEN',
  	"version_hero_title" varchar DEFAULT 'Mental Health für Unternehmen',
  	"version_hero_lede" varchar DEFAULT 'Mental Health Training, Workshops und Beratung für Ihr betriebliches Gesundheitsmanagement. Psychische Gesundheit am Arbeitsplatz stärken, Krisen früh erkennen und Ihre Mitarbeitenden wirksam unterstützen.',
  	"version_challenges_eyebrow" varchar DEFAULT 'HERAUSFORDERUNGEN',
  	"version_challenges_title" varchar DEFAULT 'Psychische Gesundheit am Arbeitsplatz',
  	"version_challenges_intro" varchar DEFAULT 'Psychische Erkrankungen gehören inzwischen zu den häufigsten Gründen für Arbeitsunfähigkeit. Als Unternehmen können Sie aktiv gegensteuern.',
  	"version_challenges_solution_label" varchar DEFAULT 'Lösung:',
  	"version_mhfa_eyebrow" varchar DEFAULT 'MENTAL HEALTH WORKSHOP',
  	"version_mhfa_title" varchar DEFAULT 'Mental Health First Aid Kurs für Unternehmen',
  	"version_mhfa_intro" varchar DEFAULT 'Erste Hilfe für die psychische Gesundheit. Sensibilisierung, Früherkennung und sichere Handlungsschritte für Ihre Mitarbeitenden und Führungskräfte. Als Mental Health Training in Präsenz oder online.',
  	"version_mhfa_link_label" varchar DEFAULT 'Zum Kursangebot',
  	"version_mhfa_link_href" varchar DEFAULT '#kursangebot',
  	"version_audiences_eyebrow" varchar DEFAULT 'ZIELGRUPPEN',
  	"version_audiences_title" varchar DEFAULT 'Für wen sind unsere Mental Health Angebote?',
  	"version_audiences_intro" varchar DEFAULT 'Unsere Workshops und Trainings richten sich an alle, die in ihrem Unternehmen Verantwortung für Menschen tragen.',
  	"version_collaboration_eyebrow" varchar DEFAULT 'ZUSAMMENARBEIT',
  	"version_collaboration_title" varchar DEFAULT 'So arbeiten wir zusammen',
  	"version_collaboration_intro" varchar DEFAULT 'Von der ersten Anfrage bis zur Durchführung in drei Schritten.',
  	"version_course_title" varchar DEFAULT 'Mental Health Workshops für Unternehmen',
  	"version_course_intro" varchar DEFAULT 'Mental First Aid Kurs, Burnout Prävention und Stress Management Training für Ihre Mitarbeitenden und Führungskräfte. In Präsenz oder online, flexibel anpassbar an Ihr Unternehmen.',
  	"version_course_goal_eyebrow" varchar DEFAULT 'ZIEL DES KURSES',
  	"version_course_goal_title" varchar DEFAULT 'Mental Health Training: Psychische Krisen erkennen und handeln',
  	"version_course_goal_intro" varchar DEFAULT 'Der Mental First Aid Kurs richtet sich an alle Mitarbeitenden, die in ihrem Alltag mit Menschen zu tun haben. Von Kolleg:innen über Führungskräfte bis hin zu Lehrenden, Sozialarbeitenden und weiteren Berufsgruppen. Keine Vorbildung nötig, Unterrichtssprache ist Deutsch, weitere Sprachen auf Anfrage.',
  	"version_course_contents_eyebrow" varchar DEFAULT 'KURSINHALTE',
  	"version_course_contents_title" varchar DEFAULT 'Inhalte des Mental Health Workshops',
  	"version_course_contents_intro" varchar DEFAULT 'Der Kurs verbindet Theorie und Praxis. Ihre Mitarbeitenden erhalten praktische Werkzeuge und das nötige Vertrauen, um in psychischen Notlagen angemessen und sicher handeln zu können.',
  	"version_formats_eyebrow" varchar DEFAULT 'KURSFORMATE',
  	"version_formats_title" varchar DEFAULT 'Mental First Aid Kurs: Formate und Preise',
  	"version_formats_intro" varchar DEFAULT 'Flexibel anpassbar an die Bedürfnisse Ihres Unternehmens. In Präsenz oder online.',
  	"version_organisation_eyebrow" varchar DEFAULT 'ORGANISATION',
  	"version_organisation_title" varchar DEFAULT 'Ablauf und Durchführung',
  	"version_organisation_intro" varchar DEFAULT 'Die Kurszeiten sind flexibel an die Bedürfnisse Ihres Unternehmens anpassbar.',
  	"version_faq_eyebrow" varchar DEFAULT 'HÄUFIGE FRAGEN',
  	"version_faq_title" varchar DEFAULT 'Fragen zum Mental Health Workshop',
  	"version__status" "enum__unternehmen_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_ueber_mich_v_version_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ueber_mich_v_version_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ueber_mich_v_version_adhs_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ueber_mich_v_version_adhs_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ueber_mich_v_version_qualifications_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ueber_mich_v_version_work_style_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ueber_mich_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_meta_title" varchar DEFAULT 'Über mich: Meike Schumann, Therapeutin online',
  	"version_meta_description" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.',
  	"version_hero_eyebrow" varchar DEFAULT 'ÜBER MICH',
  	"version_hero_title" varchar DEFAULT 'Über Meike Schumann',
  	"version_hero_lede" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.',
  	"version_story_eyebrow" varchar DEFAULT 'MEINE GESCHICHTE',
  	"version_story_title" varchar DEFAULT 'Vom Funktionieren zur echten Veränderung',
  	"version_adhs_eyebrow" varchar DEFAULT 'WARUM ICH ADHS VERSTEHE',
  	"version_adhs_title" varchar DEFAULT 'Meine eigene ADHS Diagnose mit 52',
  	"version_adhs_quote" varchar DEFAULT 'Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?" und wie befreiend es sein kann, sich endlich zu verstehen.',
  	"version_adhs_name" varchar DEFAULT 'Meike Schumann',
  	"version_adhs_sub" varchar DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching.',
  	"version_qualifications_eyebrow" varchar DEFAULT 'WOBEI ICH DIR HELFE',
  	"version_qualifications_title" varchar DEFAULT 'Online Therapie bei Depression, Angst, Burnout und Selbstzweifeln',
  	"version_qualifications_intro" varchar DEFAULT 'Mit Kognitiver Verhaltenstherapie online und Coaching begleite ich dich bei den Themen, die dein Leben gerade belasten.',
  	"version_work_style_eyebrow" varchar DEFAULT 'SO ARBEITE ICH',
  	"version_work_style_title" varchar DEFAULT 'Therapeutin online: So arbeite ich',
  	"version_work_style_intro" varchar DEFAULT 'Als Heilpraktikerin für Psychotherapie online arbeite ich flexibel, evidenzbasiert und individuell auf dich abgestimmt.',
  	"version_languages_eyebrow" varchar DEFAULT 'SPRACHEN',
  	"version_languages_text" varchar DEFAULT 'Ich arbeite auf Deutsch und Englisch. Alle Sitzungen, ob Therapie, Coaching oder Diagnostik, sind in beiden Sprachen möglich.',
  	"version__status" "enum__ueber_mich_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_termin_buchen_v_version_page_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_termin_buchen_v_version_page_start_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_termin_buchen_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_page_title" varchar DEFAULT 'Termin buchen: Kostenloses Erstgespräch Psychotherapie online',
  	"version_page_eyebrow" varchar DEFAULT 'TERMIN BUCHEN',
  	"version_page_h1" varchar DEFAULT 'Termin für Online Therapie & Coaching buchen',
  	"version_page_lede" varchar DEFAULT 'Therapie und Coaching für Privatpersonen. Mental Health Training für Unternehmen. Schnelle Termine, keine Wartezeit.',
  	"version_page_privat_eyebrow" varchar DEFAULT 'FÜR PRIVATPERSONEN',
  	"version_page_privat_title" varchar DEFAULT 'Psychotherapie online buchen',
  	"version_page_privat_intro" varchar DEFAULT 'Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.',
  	"version_page_privat_prices_link_label" varchar DEFAULT 'Preispläne ansehen',
  	"version_page_privat_prices_link_href" varchar DEFAULT '/online-therapie#kosten',
  	"version_page_firmen_eyebrow" varchar DEFAULT 'FÜR UNTERNEHMEN UND INSTITUTIONEN',
  	"version_page_firmen_title" varchar DEFAULT 'Mental Health Training buchen',
  	"version_page_firmen_intro" varchar DEFAULT 'Mental First Aid Kurse und Coaching für Ihr Unternehmen und Institutionen. Für ein individuelles Angebot nehmen Sie gerne Kontakt auf.',
  	"version_page_start_eyebrow" varchar DEFAULT 'SO STARTEN WIR',
  	"version_page_start_title" varchar DEFAULT 'Was passiert im Erstgespräch für Psychotherapie online',
  	"version_page_start_intro" varchar DEFAULT 'Vom ersten Kontakt bis zum Start der Zusammenarbeit.',
  	"version_page_hours_title" varchar DEFAULT 'Sprechzeiten',
  	"version_page_hours_note" varchar DEFAULT 'Flexible Termine: Online per Videocall, passend zu deinem Alltag.',
  	"version_page_hours_phone_label" varchar DEFAULT 'Telefon',
  	"version_page_hours_phone_note" varchar DEFAULT 'Bequem von zuhause, über Doctolib. Auf Anfrage auch Präsenz in Hannover/Wedemark oder zeitweise an der Algarve (Portugal).',
  	"version_page_hours_today" varchar DEFAULT 'Heute',
  	"version_page_book_eyebrow" varchar DEFAULT 'SERVICE BUCHEN',
  	"version_page_book_title" varchar DEFAULT 'Datum und Uhrzeit wählen',
  	"version_page_book_intro" varchar DEFAULT 'Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.',
  	"version_booking_loading" varchar DEFAULT 'Termine werden geladen …',
  	"version_booking_slots_title" varchar DEFAULT 'Wunschtermine der nächsten Tage',
  	"version_booking_evening" varchar DEFAULT 'Abendtermin',
  	"version_booking_evening_note" varchar DEFAULT 'Termine mit dunkler Unterkante sind Abendtermine ab 18 Uhr.',
  	"version_booking_chosen" varchar DEFAULT 'Gewählt:',
  	"version_booking_none_chosen" varchar DEFAULT 'Noch kein Termin gewählt.',
  	"version_booking_no_slot_needed" varchar DEFAULT 'Für Kurse und Workshops stimmen wir Termin, Format und Umfang gemeinsam ab. Schicken Sie einfach Ihre Anfrage.',
  	"version_booking_groups_privat" varchar DEFAULT 'Für Privatpersonen',
  	"version_booking_groups_unternehmen" varchar DEFAULT 'Für Unternehmen',
  	"version_booking_fields_service" varchar DEFAULT 'Leistung',
  	"version_booking_fields_name" varchar DEFAULT 'Name',
  	"version_booking_fields_email" varchar DEFAULT 'E-Mail',
  	"version_booking_fields_phone" varchar DEFAULT 'Telefon',
  	"version_booking_optional" varchar DEFAULT '(optional)',
  	"version_booking_consent" varchar DEFAULT 'Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Terminanfrage verwendet werden.',
  	"version_booking_privacy_link" varchar DEFAULT 'Datenschutzerklärung',
  	"version_booking_submit" varchar DEFAULT 'Buchung anfragen',
  	"version_booking_sending" varchar DEFAULT 'Wird gesendet …',
  	"version_booking_confirm_note" varchar DEFAULT 'Deine Anfrage ist noch keine feste Buchung: Ich bestätige den Termin innerhalb eines Werktags per E-Mail oder Telefon.',
  	"version_booking_sent_title" varchar DEFAULT 'Danke, deine Anfrage ist angekommen.',
  	"version_booking_sent_text" varchar DEFAULT 'Ich melde mich innerhalb eines Werktags per E-Mail oder Telefon und bestätige deinen Termin.',
  	"version_booking_errors_slot_missing" varchar DEFAULT 'Bitte wähle zuerst einen Wunschtermin.',
  	"version_booking_errors_slot" varchar DEFAULT 'Dieser Termin ist leider nicht mehr verfügbar. Bitte wähle einen anderen.',
  	"version_booking_errors_name" varchar DEFAULT 'Bitte gib deinen Namen an.',
  	"version_booking_errors_email" varchar DEFAULT 'Bitte prüfe deine E-Mail-Adresse.',
  	"version_booking_errors_phone" varchar DEFAULT 'Bitte prüfe deine Telefonnummer.',
  	"version_booking_errors_consent" varchar DEFAULT 'Bitte bestätige die Einwilligung.',
  	"version_booking_errors_service" varchar DEFAULT 'Bitte wähle eine Leistung.',
  	"version_booking_errors_not_configured" varchar DEFAULT 'Die Anfrage konnte gerade nicht gesendet werden. Bitte schreib mir direkt:',
  	"version_booking_errors_send_failed" varchar DEFAULT 'Die Anfrage konnte gerade nicht gesendet werden. Bitte schreib mir direkt:',
  	"version_booking_errors_network" varchar DEFAULT 'Keine Verbindung. Bitte versuche es erneut oder schreib mir direkt:',
  	"version_picker_title" varchar DEFAULT 'Nächste Termine',
  	"version_picker_label" varchar DEFAULT 'Kennenlerngespräch',
  	"version_picker_times" varchar DEFAULT 'Zeiten',
  	"version_picker_summary" varchar DEFAULT 'Kostenloses Kennenlerngespräch per Videocall.',
  	"version_picker_cta" varchar DEFAULT 'Termin anfragen',
  	"version_picker_all" varchar DEFAULT 'Alle Termine',
  	"version__status" "enum__termin_buchen_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_termine_v_version_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"group" "enum__termine_v_version_services_group",
  	"title" varchar,
  	"text" varchar,
  	"duration" varchar,
  	"needs_slot" boolean,
  	"price" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_termine_v_version_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"day" varchar,
  	"start" varchar,
  	"end" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_termine_v_version_closed_dates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_termine_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__termine_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_rechtliches_v_version_impressum" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rechtliches_v_version_datenschutz" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rechtliches_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__rechtliches_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_bilder_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_lead_src_id" integer,
  	"version_lead_alt" varchar DEFAULT 'Meike Schumann reißt am Strand die Arme in die Höhe',
  	"version_hero_src_id" integer,
  	"version_hero_alt" varchar DEFAULT 'Meike Schumann sitzt lächelnd auf einem Felsen am Strand',
  	"version_portrait_src_id" integer,
  	"version_portrait_alt" varchar DEFAULT 'Porträt von Meike Schumann vor einer hellen Wand',
  	"version_approach_src_id" integer,
  	"version_approach_alt" varchar DEFAULT 'Meike Schumann steht auf einem Felsen am Meer und blickt in die Ferne',
  	"version_testimonials_src_id" integer,
  	"version_testimonials_alt" varchar DEFAULT 'Meike Schumann mit zwei Hunden am Strand',
  	"version_business_src_id" integer,
  	"version_business_alt" varchar DEFAULT 'Meike Schumann sitzt auf einer Holzbank',
  	"version_process_src_id" integer,
  	"version_process_alt" varchar DEFAULT 'Meike Schumann sitzt lächelnd auf einem Felsen am Strand',
  	"version_cta_src_id" integer,
  	"version_cta_alt" varchar DEFAULT '',
  	"version__status" "enum__bilder_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "website" ADD COLUMN "_status" "enum_website_status" DEFAULT 'draft';
  ALTER TABLE "startseite" ADD COLUMN "_status" "enum_startseite_status" DEFAULT 'draft';
  ALTER TABLE "online_therapie" ADD COLUMN "_status" "enum_online_therapie_status" DEFAULT 'draft';
  ALTER TABLE "verhaltenstherapie" ADD COLUMN "_status" "enum_verhaltenstherapie_status" DEFAULT 'draft';
  ALTER TABLE "adhs_therapie" ADD COLUMN "_status" "enum_adhs_therapie_status" DEFAULT 'draft';
  ALTER TABLE "unternehmen" ADD COLUMN "_status" "enum_unternehmen_status" DEFAULT 'draft';
  ALTER TABLE "ueber_mich" ADD COLUMN "_status" "enum_ueber_mich_status" DEFAULT 'draft';
  ALTER TABLE "termin_buchen" ADD COLUMN "_status" "enum_termin_buchen_status" DEFAULT 'draft';
  ALTER TABLE "termine" ADD COLUMN "_status" "enum_termine_status" DEFAULT 'draft';
  ALTER TABLE "rechtliches" ADD COLUMN "_status" "enum_rechtliches_status" DEFAULT 'draft';
  ALTER TABLE "bilder" ADD COLUMN "_status" "enum_bilder_status" DEFAULT 'draft';
  ALTER TABLE "_website_v_version_nav" ADD CONSTRAINT "_website_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_website_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_v_version_footer_columns_links" ADD CONSTRAINT "_website_v_version_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_website_v_version_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_v_version_footer_columns" ADD CONSTRAINT "_website_v_version_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_website_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_v_version_footer_legal" ADD CONSTRAINT "_website_v_version_footer_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_website_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_welcome_paragraphs" ADD CONSTRAINT "_startseite_v_version_welcome_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_adhs_bullets" ADD CONSTRAINT "_startseite_v_version_adhs_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_benefits_items" ADD CONSTRAINT "_startseite_v_version_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_services_items" ADD CONSTRAINT "_startseite_v_version_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_services_groups_items" ADD CONSTRAINT "_startseite_v_version_services_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v_version_services_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_services_groups" ADD CONSTRAINT "_startseite_v_version_services_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_approach_items" ADD CONSTRAINT "_startseite_v_version_approach_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_process_steps" ADD CONSTRAINT "_startseite_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_business_bullets" ADD CONSTRAINT "_startseite_v_version_business_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_business_stats" ADD CONSTRAINT "_startseite_v_version_business_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_testimonials_items" ADD CONSTRAINT "_startseite_v_version_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startseite_v_version_cta_band_facts" ADD CONSTRAINT "_startseite_v_version_cta_band_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startseite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_header_actions" ADD CONSTRAINT "_online_therapie_v_version_header_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_header_glance_rows" ADD CONSTRAINT "_online_therapie_v_version_header_glance_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_features" ADD CONSTRAINT "_online_therapie_v_version_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_hilfe_items" ADD CONSTRAINT "_online_therapie_v_version_hilfe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_angebot_items" ADD CONSTRAINT "_online_therapie_v_version_angebot_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_angebot_items" ADD CONSTRAINT "_online_therapie_v_version_angebot_items_image_src__bc93b374_fk" FOREIGN KEY ("image_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_kosten_rows" ADD CONSTRAINT "_online_therapie_v_version_kosten_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_pakete_groups_rows" ADD CONSTRAINT "_online_therapie_v_version_pakete_groups_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v_version_pakete_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_pakete_groups" ADD CONSTRAINT "_online_therapie_v_version_pakete_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_vorteile_items" ADD CONSTRAINT "_online_therapie_v_version_vorteile_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_start_steps" ADD CONSTRAINT "_online_therapie_v_version_start_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_online_therapie_v_version_faq_items" ADD CONSTRAINT "_online_therapie_v_version_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_online_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaltenstherapie_v_version_header_actions" ADD CONSTRAINT "_verhaltenstherapie_v_version_header_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaltenstherapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaltenstherapie_v_version_methoden_items" ADD CONSTRAINT "_verhaltenstherapie_v_version_methoden_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaltenstherapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaltenstherapie_v_version_hilfe_items" ADD CONSTRAINT "_verhaltenstherapie_v_version_hilfe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaltenstherapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaltenstherapie_v_version_pakete_items_bullets" ADD CONSTRAINT "_verhaltenstherapie_v_version_pakete_items_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaltenstherapie_v_version_pakete_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaltenstherapie_v_version_pakete_items" ADD CONSTRAINT "_verhaltenstherapie_v_version_pakete_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaltenstherapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaltenstherapie_v_version_faq_items" ADD CONSTRAINT "_verhaltenstherapie_v_version_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaltenstherapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_header_actions" ADD CONSTRAINT "_adhs_therapie_v_version_header_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_verstehen_paragraphs" ADD CONSTRAINT "_adhs_therapie_v_version_verstehen_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_ablauf_steps" ADD CONSTRAINT "_adhs_therapie_v_version_ablauf_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_pakete_items_bullets" ADD CONSTRAINT "_adhs_therapie_v_version_pakete_items_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v_version_pakete_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_pakete_items" ADD CONSTRAINT "_adhs_therapie_v_version_pakete_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_geschichte_paragraphs" ADD CONSTRAINT "_adhs_therapie_v_version_geschichte_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adhs_therapie_v_version_faq_items" ADD CONSTRAINT "_adhs_therapie_v_version_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_adhs_therapie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_hero_actions" ADD CONSTRAINT "_unternehmen_v_version_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_challenges_items" ADD CONSTRAINT "_unternehmen_v_version_challenges_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_mhfa_bullets" ADD CONSTRAINT "_unternehmen_v_version_mhfa_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_audiences_items" ADD CONSTRAINT "_unternehmen_v_version_audiences_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_collaboration_steps" ADD CONSTRAINT "_unternehmen_v_version_collaboration_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_course_actions" ADD CONSTRAINT "_unternehmen_v_version_course_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_course_goal_bullets" ADD CONSTRAINT "_unternehmen_v_version_course_goal_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_course_contents_items" ADD CONSTRAINT "_unternehmen_v_version_course_contents_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_formats_packages_bullets" ADD CONSTRAINT "_unternehmen_v_version_formats_packages_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v_version_formats_packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_formats_packages" ADD CONSTRAINT "_unternehmen_v_version_formats_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_organisation_steps" ADD CONSTRAINT "_unternehmen_v_version_organisation_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_unternehmen_v_version_faq_items" ADD CONSTRAINT "_unternehmen_v_version_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_unternehmen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ueber_mich_v_version_hero_actions" ADD CONSTRAINT "_ueber_mich_v_version_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ueber_mich_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ueber_mich_v_version_story_paragraphs" ADD CONSTRAINT "_ueber_mich_v_version_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ueber_mich_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ueber_mich_v_version_adhs_paragraphs" ADD CONSTRAINT "_ueber_mich_v_version_adhs_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ueber_mich_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ueber_mich_v_version_adhs_facts" ADD CONSTRAINT "_ueber_mich_v_version_adhs_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ueber_mich_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ueber_mich_v_version_qualifications_items" ADD CONSTRAINT "_ueber_mich_v_version_qualifications_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ueber_mich_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ueber_mich_v_version_work_style_items" ADD CONSTRAINT "_ueber_mich_v_version_work_style_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ueber_mich_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_termin_buchen_v_version_page_actions" ADD CONSTRAINT "_termin_buchen_v_version_page_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_termin_buchen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_termin_buchen_v_version_page_start_steps" ADD CONSTRAINT "_termin_buchen_v_version_page_start_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_termin_buchen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_termine_v_version_services" ADD CONSTRAINT "_termine_v_version_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_termine_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_termine_v_version_hours" ADD CONSTRAINT "_termine_v_version_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_termine_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_termine_v_version_closed_dates" ADD CONSTRAINT "_termine_v_version_closed_dates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_termine_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rechtliches_v_version_impressum" ADD CONSTRAINT "_rechtliches_v_version_impressum_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rechtliches_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rechtliches_v_version_datenschutz" ADD CONSTRAINT "_rechtliches_v_version_datenschutz_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rechtliches_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_lead_src_id_media_id_fk" FOREIGN KEY ("version_lead_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_hero_src_id_media_id_fk" FOREIGN KEY ("version_hero_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_portrait_src_id_media_id_fk" FOREIGN KEY ("version_portrait_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_approach_src_id_media_id_fk" FOREIGN KEY ("version_approach_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_testimonials_src_id_media_id_fk" FOREIGN KEY ("version_testimonials_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_business_src_id_media_id_fk" FOREIGN KEY ("version_business_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_process_src_id_media_id_fk" FOREIGN KEY ("version_process_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bilder_v" ADD CONSTRAINT "_bilder_v_version_cta_src_id_media_id_fk" FOREIGN KEY ("version_cta_src_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "_website_v_version_nav_order_idx" ON "_website_v_version_nav" USING btree ("_order");
  CREATE INDEX "_website_v_version_nav_parent_id_idx" ON "_website_v_version_nav" USING btree ("_parent_id");
  CREATE INDEX "_website_v_version_footer_columns_links_order_idx" ON "_website_v_version_footer_columns_links" USING btree ("_order");
  CREATE INDEX "_website_v_version_footer_columns_links_parent_id_idx" ON "_website_v_version_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "_website_v_version_footer_columns_order_idx" ON "_website_v_version_footer_columns" USING btree ("_order");
  CREATE INDEX "_website_v_version_footer_columns_parent_id_idx" ON "_website_v_version_footer_columns" USING btree ("_parent_id");
  CREATE INDEX "_website_v_version_footer_legal_order_idx" ON "_website_v_version_footer_legal" USING btree ("_order");
  CREATE INDEX "_website_v_version_footer_legal_parent_id_idx" ON "_website_v_version_footer_legal" USING btree ("_parent_id");
  CREATE INDEX "_website_v_version_version__status_idx" ON "_website_v" USING btree ("version__status");
  CREATE INDEX "_website_v_created_at_idx" ON "_website_v" USING btree ("created_at");
  CREATE INDEX "_website_v_updated_at_idx" ON "_website_v" USING btree ("updated_at");
  CREATE INDEX "_website_v_latest_idx" ON "_website_v" USING btree ("latest");
  CREATE INDEX "_website_v_autosave_idx" ON "_website_v" USING btree ("autosave");
  CREATE INDEX "_startseite_v_version_welcome_paragraphs_order_idx" ON "_startseite_v_version_welcome_paragraphs" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_welcome_paragraphs_parent_id_idx" ON "_startseite_v_version_welcome_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_adhs_bullets_order_idx" ON "_startseite_v_version_adhs_bullets" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_adhs_bullets_parent_id_idx" ON "_startseite_v_version_adhs_bullets" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_benefits_items_order_idx" ON "_startseite_v_version_benefits_items" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_benefits_items_parent_id_idx" ON "_startseite_v_version_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_services_items_order_idx" ON "_startseite_v_version_services_items" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_services_items_parent_id_idx" ON "_startseite_v_version_services_items" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_services_groups_items_order_idx" ON "_startseite_v_version_services_groups_items" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_services_groups_items_parent_id_idx" ON "_startseite_v_version_services_groups_items" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_services_groups_order_idx" ON "_startseite_v_version_services_groups" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_services_groups_parent_id_idx" ON "_startseite_v_version_services_groups" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_approach_items_order_idx" ON "_startseite_v_version_approach_items" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_approach_items_parent_id_idx" ON "_startseite_v_version_approach_items" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_process_steps_order_idx" ON "_startseite_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_process_steps_parent_id_idx" ON "_startseite_v_version_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_business_bullets_order_idx" ON "_startseite_v_version_business_bullets" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_business_bullets_parent_id_idx" ON "_startseite_v_version_business_bullets" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_business_stats_order_idx" ON "_startseite_v_version_business_stats" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_business_stats_parent_id_idx" ON "_startseite_v_version_business_stats" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_testimonials_items_order_idx" ON "_startseite_v_version_testimonials_items" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_testimonials_items_parent_id_idx" ON "_startseite_v_version_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_cta_band_facts_order_idx" ON "_startseite_v_version_cta_band_facts" USING btree ("_order");
  CREATE INDEX "_startseite_v_version_cta_band_facts_parent_id_idx" ON "_startseite_v_version_cta_band_facts" USING btree ("_parent_id");
  CREATE INDEX "_startseite_v_version_version__status_idx" ON "_startseite_v" USING btree ("version__status");
  CREATE INDEX "_startseite_v_created_at_idx" ON "_startseite_v" USING btree ("created_at");
  CREATE INDEX "_startseite_v_updated_at_idx" ON "_startseite_v" USING btree ("updated_at");
  CREATE INDEX "_startseite_v_latest_idx" ON "_startseite_v" USING btree ("latest");
  CREATE INDEX "_startseite_v_autosave_idx" ON "_startseite_v" USING btree ("autosave");
  CREATE INDEX "_online_therapie_v_version_header_actions_order_idx" ON "_online_therapie_v_version_header_actions" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_header_actions_parent_id_idx" ON "_online_therapie_v_version_header_actions" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_header_glance_rows_order_idx" ON "_online_therapie_v_version_header_glance_rows" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_header_glance_rows_parent_id_idx" ON "_online_therapie_v_version_header_glance_rows" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_features_order_idx" ON "_online_therapie_v_version_features" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_features_parent_id_idx" ON "_online_therapie_v_version_features" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_hilfe_items_order_idx" ON "_online_therapie_v_version_hilfe_items" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_hilfe_items_parent_id_idx" ON "_online_therapie_v_version_hilfe_items" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_angebot_items_order_idx" ON "_online_therapie_v_version_angebot_items" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_angebot_items_parent_id_idx" ON "_online_therapie_v_version_angebot_items" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_angebot_items_image_image_src_idx" ON "_online_therapie_v_version_angebot_items" USING btree ("image_src_id");
  CREATE INDEX "_online_therapie_v_version_kosten_rows_order_idx" ON "_online_therapie_v_version_kosten_rows" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_kosten_rows_parent_id_idx" ON "_online_therapie_v_version_kosten_rows" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_pakete_groups_rows_order_idx" ON "_online_therapie_v_version_pakete_groups_rows" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_pakete_groups_rows_parent_id_idx" ON "_online_therapie_v_version_pakete_groups_rows" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_pakete_groups_order_idx" ON "_online_therapie_v_version_pakete_groups" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_pakete_groups_parent_id_idx" ON "_online_therapie_v_version_pakete_groups" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_vorteile_items_order_idx" ON "_online_therapie_v_version_vorteile_items" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_vorteile_items_parent_id_idx" ON "_online_therapie_v_version_vorteile_items" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_start_steps_order_idx" ON "_online_therapie_v_version_start_steps" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_start_steps_parent_id_idx" ON "_online_therapie_v_version_start_steps" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_faq_items_order_idx" ON "_online_therapie_v_version_faq_items" USING btree ("_order");
  CREATE INDEX "_online_therapie_v_version_faq_items_parent_id_idx" ON "_online_therapie_v_version_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_online_therapie_v_version_version__status_idx" ON "_online_therapie_v" USING btree ("version__status");
  CREATE INDEX "_online_therapie_v_created_at_idx" ON "_online_therapie_v" USING btree ("created_at");
  CREATE INDEX "_online_therapie_v_updated_at_idx" ON "_online_therapie_v" USING btree ("updated_at");
  CREATE INDEX "_online_therapie_v_latest_idx" ON "_online_therapie_v" USING btree ("latest");
  CREATE INDEX "_online_therapie_v_autosave_idx" ON "_online_therapie_v" USING btree ("autosave");
  CREATE INDEX "_verhaltenstherapie_v_version_header_actions_order_idx" ON "_verhaltenstherapie_v_version_header_actions" USING btree ("_order");
  CREATE INDEX "_verhaltenstherapie_v_version_header_actions_parent_id_idx" ON "_verhaltenstherapie_v_version_header_actions" USING btree ("_parent_id");
  CREATE INDEX "_verhaltenstherapie_v_version_methoden_items_order_idx" ON "_verhaltenstherapie_v_version_methoden_items" USING btree ("_order");
  CREATE INDEX "_verhaltenstherapie_v_version_methoden_items_parent_id_idx" ON "_verhaltenstherapie_v_version_methoden_items" USING btree ("_parent_id");
  CREATE INDEX "_verhaltenstherapie_v_version_hilfe_items_order_idx" ON "_verhaltenstherapie_v_version_hilfe_items" USING btree ("_order");
  CREATE INDEX "_verhaltenstherapie_v_version_hilfe_items_parent_id_idx" ON "_verhaltenstherapie_v_version_hilfe_items" USING btree ("_parent_id");
  CREATE INDEX "_verhaltenstherapie_v_version_pakete_items_bullets_order_idx" ON "_verhaltenstherapie_v_version_pakete_items_bullets" USING btree ("_order");
  CREATE INDEX "_verhaltenstherapie_v_version_pakete_items_bullets_9a9bc461_idx" ON "_verhaltenstherapie_v_version_pakete_items_bullets" USING btree ("_parent_id");
  CREATE INDEX "_verhaltenstherapie_v_version_pakete_items_order_idx" ON "_verhaltenstherapie_v_version_pakete_items" USING btree ("_order");
  CREATE INDEX "_verhaltenstherapie_v_version_pakete_items_parent_id_idx" ON "_verhaltenstherapie_v_version_pakete_items" USING btree ("_parent_id");
  CREATE INDEX "_verhaltenstherapie_v_version_faq_items_order_idx" ON "_verhaltenstherapie_v_version_faq_items" USING btree ("_order");
  CREATE INDEX "_verhaltenstherapie_v_version_faq_items_parent_id_idx" ON "_verhaltenstherapie_v_version_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_verhaltenstherapie_v_version_version__status_idx" ON "_verhaltenstherapie_v" USING btree ("version__status");
  CREATE INDEX "_verhaltenstherapie_v_created_at_idx" ON "_verhaltenstherapie_v" USING btree ("created_at");
  CREATE INDEX "_verhaltenstherapie_v_updated_at_idx" ON "_verhaltenstherapie_v" USING btree ("updated_at");
  CREATE INDEX "_verhaltenstherapie_v_latest_idx" ON "_verhaltenstherapie_v" USING btree ("latest");
  CREATE INDEX "_verhaltenstherapie_v_autosave_idx" ON "_verhaltenstherapie_v" USING btree ("autosave");
  CREATE INDEX "_adhs_therapie_v_version_header_actions_order_idx" ON "_adhs_therapie_v_version_header_actions" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_header_actions_parent_id_idx" ON "_adhs_therapie_v_version_header_actions" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_verstehen_paragraphs_order_idx" ON "_adhs_therapie_v_version_verstehen_paragraphs" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_verstehen_paragraphs_parent_id_idx" ON "_adhs_therapie_v_version_verstehen_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_ablauf_steps_order_idx" ON "_adhs_therapie_v_version_ablauf_steps" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_ablauf_steps_parent_id_idx" ON "_adhs_therapie_v_version_ablauf_steps" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_pakete_items_bullets_order_idx" ON "_adhs_therapie_v_version_pakete_items_bullets" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_pakete_items_bullets_parent_id_idx" ON "_adhs_therapie_v_version_pakete_items_bullets" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_pakete_items_order_idx" ON "_adhs_therapie_v_version_pakete_items" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_pakete_items_parent_id_idx" ON "_adhs_therapie_v_version_pakete_items" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_geschichte_paragraphs_order_idx" ON "_adhs_therapie_v_version_geschichte_paragraphs" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_geschichte_paragraphs_parent_id_idx" ON "_adhs_therapie_v_version_geschichte_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_faq_items_order_idx" ON "_adhs_therapie_v_version_faq_items" USING btree ("_order");
  CREATE INDEX "_adhs_therapie_v_version_faq_items_parent_id_idx" ON "_adhs_therapie_v_version_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_adhs_therapie_v_version_version__status_idx" ON "_adhs_therapie_v" USING btree ("version__status");
  CREATE INDEX "_adhs_therapie_v_created_at_idx" ON "_adhs_therapie_v" USING btree ("created_at");
  CREATE INDEX "_adhs_therapie_v_updated_at_idx" ON "_adhs_therapie_v" USING btree ("updated_at");
  CREATE INDEX "_adhs_therapie_v_latest_idx" ON "_adhs_therapie_v" USING btree ("latest");
  CREATE INDEX "_adhs_therapie_v_autosave_idx" ON "_adhs_therapie_v" USING btree ("autosave");
  CREATE INDEX "_unternehmen_v_version_hero_actions_order_idx" ON "_unternehmen_v_version_hero_actions" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_hero_actions_parent_id_idx" ON "_unternehmen_v_version_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_challenges_items_order_idx" ON "_unternehmen_v_version_challenges_items" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_challenges_items_parent_id_idx" ON "_unternehmen_v_version_challenges_items" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_mhfa_bullets_order_idx" ON "_unternehmen_v_version_mhfa_bullets" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_mhfa_bullets_parent_id_idx" ON "_unternehmen_v_version_mhfa_bullets" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_audiences_items_order_idx" ON "_unternehmen_v_version_audiences_items" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_audiences_items_parent_id_idx" ON "_unternehmen_v_version_audiences_items" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_collaboration_steps_order_idx" ON "_unternehmen_v_version_collaboration_steps" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_collaboration_steps_parent_id_idx" ON "_unternehmen_v_version_collaboration_steps" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_course_actions_order_idx" ON "_unternehmen_v_version_course_actions" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_course_actions_parent_id_idx" ON "_unternehmen_v_version_course_actions" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_course_goal_bullets_order_idx" ON "_unternehmen_v_version_course_goal_bullets" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_course_goal_bullets_parent_id_idx" ON "_unternehmen_v_version_course_goal_bullets" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_course_contents_items_order_idx" ON "_unternehmen_v_version_course_contents_items" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_course_contents_items_parent_id_idx" ON "_unternehmen_v_version_course_contents_items" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_formats_packages_bullets_order_idx" ON "_unternehmen_v_version_formats_packages_bullets" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_formats_packages_bullets_parent_id_idx" ON "_unternehmen_v_version_formats_packages_bullets" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_formats_packages_order_idx" ON "_unternehmen_v_version_formats_packages" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_formats_packages_parent_id_idx" ON "_unternehmen_v_version_formats_packages" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_organisation_steps_order_idx" ON "_unternehmen_v_version_organisation_steps" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_organisation_steps_parent_id_idx" ON "_unternehmen_v_version_organisation_steps" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_faq_items_order_idx" ON "_unternehmen_v_version_faq_items" USING btree ("_order");
  CREATE INDEX "_unternehmen_v_version_faq_items_parent_id_idx" ON "_unternehmen_v_version_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_unternehmen_v_version_version__status_idx" ON "_unternehmen_v" USING btree ("version__status");
  CREATE INDEX "_unternehmen_v_created_at_idx" ON "_unternehmen_v" USING btree ("created_at");
  CREATE INDEX "_unternehmen_v_updated_at_idx" ON "_unternehmen_v" USING btree ("updated_at");
  CREATE INDEX "_unternehmen_v_latest_idx" ON "_unternehmen_v" USING btree ("latest");
  CREATE INDEX "_unternehmen_v_autosave_idx" ON "_unternehmen_v" USING btree ("autosave");
  CREATE INDEX "_ueber_mich_v_version_hero_actions_order_idx" ON "_ueber_mich_v_version_hero_actions" USING btree ("_order");
  CREATE INDEX "_ueber_mich_v_version_hero_actions_parent_id_idx" ON "_ueber_mich_v_version_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "_ueber_mich_v_version_story_paragraphs_order_idx" ON "_ueber_mich_v_version_story_paragraphs" USING btree ("_order");
  CREATE INDEX "_ueber_mich_v_version_story_paragraphs_parent_id_idx" ON "_ueber_mich_v_version_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_ueber_mich_v_version_adhs_paragraphs_order_idx" ON "_ueber_mich_v_version_adhs_paragraphs" USING btree ("_order");
  CREATE INDEX "_ueber_mich_v_version_adhs_paragraphs_parent_id_idx" ON "_ueber_mich_v_version_adhs_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_ueber_mich_v_version_adhs_facts_order_idx" ON "_ueber_mich_v_version_adhs_facts" USING btree ("_order");
  CREATE INDEX "_ueber_mich_v_version_adhs_facts_parent_id_idx" ON "_ueber_mich_v_version_adhs_facts" USING btree ("_parent_id");
  CREATE INDEX "_ueber_mich_v_version_qualifications_items_order_idx" ON "_ueber_mich_v_version_qualifications_items" USING btree ("_order");
  CREATE INDEX "_ueber_mich_v_version_qualifications_items_parent_id_idx" ON "_ueber_mich_v_version_qualifications_items" USING btree ("_parent_id");
  CREATE INDEX "_ueber_mich_v_version_work_style_items_order_idx" ON "_ueber_mich_v_version_work_style_items" USING btree ("_order");
  CREATE INDEX "_ueber_mich_v_version_work_style_items_parent_id_idx" ON "_ueber_mich_v_version_work_style_items" USING btree ("_parent_id");
  CREATE INDEX "_ueber_mich_v_version_version__status_idx" ON "_ueber_mich_v" USING btree ("version__status");
  CREATE INDEX "_ueber_mich_v_created_at_idx" ON "_ueber_mich_v" USING btree ("created_at");
  CREATE INDEX "_ueber_mich_v_updated_at_idx" ON "_ueber_mich_v" USING btree ("updated_at");
  CREATE INDEX "_ueber_mich_v_latest_idx" ON "_ueber_mich_v" USING btree ("latest");
  CREATE INDEX "_ueber_mich_v_autosave_idx" ON "_ueber_mich_v" USING btree ("autosave");
  CREATE INDEX "_termin_buchen_v_version_page_actions_order_idx" ON "_termin_buchen_v_version_page_actions" USING btree ("_order");
  CREATE INDEX "_termin_buchen_v_version_page_actions_parent_id_idx" ON "_termin_buchen_v_version_page_actions" USING btree ("_parent_id");
  CREATE INDEX "_termin_buchen_v_version_page_start_steps_order_idx" ON "_termin_buchen_v_version_page_start_steps" USING btree ("_order");
  CREATE INDEX "_termin_buchen_v_version_page_start_steps_parent_id_idx" ON "_termin_buchen_v_version_page_start_steps" USING btree ("_parent_id");
  CREATE INDEX "_termin_buchen_v_version_version__status_idx" ON "_termin_buchen_v" USING btree ("version__status");
  CREATE INDEX "_termin_buchen_v_created_at_idx" ON "_termin_buchen_v" USING btree ("created_at");
  CREATE INDEX "_termin_buchen_v_updated_at_idx" ON "_termin_buchen_v" USING btree ("updated_at");
  CREATE INDEX "_termin_buchen_v_latest_idx" ON "_termin_buchen_v" USING btree ("latest");
  CREATE INDEX "_termin_buchen_v_autosave_idx" ON "_termin_buchen_v" USING btree ("autosave");
  CREATE INDEX "_termine_v_version_services_order_idx" ON "_termine_v_version_services" USING btree ("_order");
  CREATE INDEX "_termine_v_version_services_parent_id_idx" ON "_termine_v_version_services" USING btree ("_parent_id");
  CREATE INDEX "_termine_v_version_hours_order_idx" ON "_termine_v_version_hours" USING btree ("_order");
  CREATE INDEX "_termine_v_version_hours_parent_id_idx" ON "_termine_v_version_hours" USING btree ("_parent_id");
  CREATE INDEX "_termine_v_version_closed_dates_order_idx" ON "_termine_v_version_closed_dates" USING btree ("_order");
  CREATE INDEX "_termine_v_version_closed_dates_parent_id_idx" ON "_termine_v_version_closed_dates" USING btree ("_parent_id");
  CREATE INDEX "_termine_v_version_version__status_idx" ON "_termine_v" USING btree ("version__status");
  CREATE INDEX "_termine_v_created_at_idx" ON "_termine_v" USING btree ("created_at");
  CREATE INDEX "_termine_v_updated_at_idx" ON "_termine_v" USING btree ("updated_at");
  CREATE INDEX "_termine_v_latest_idx" ON "_termine_v" USING btree ("latest");
  CREATE INDEX "_termine_v_autosave_idx" ON "_termine_v" USING btree ("autosave");
  CREATE INDEX "_rechtliches_v_version_impressum_order_idx" ON "_rechtliches_v_version_impressum" USING btree ("_order");
  CREATE INDEX "_rechtliches_v_version_impressum_parent_id_idx" ON "_rechtliches_v_version_impressum" USING btree ("_parent_id");
  CREATE INDEX "_rechtliches_v_version_datenschutz_order_idx" ON "_rechtliches_v_version_datenschutz" USING btree ("_order");
  CREATE INDEX "_rechtliches_v_version_datenschutz_parent_id_idx" ON "_rechtliches_v_version_datenschutz" USING btree ("_parent_id");
  CREATE INDEX "_rechtliches_v_version_version__status_idx" ON "_rechtliches_v" USING btree ("version__status");
  CREATE INDEX "_rechtliches_v_created_at_idx" ON "_rechtliches_v" USING btree ("created_at");
  CREATE INDEX "_rechtliches_v_updated_at_idx" ON "_rechtliches_v" USING btree ("updated_at");
  CREATE INDEX "_rechtliches_v_latest_idx" ON "_rechtliches_v" USING btree ("latest");
  CREATE INDEX "_rechtliches_v_autosave_idx" ON "_rechtliches_v" USING btree ("autosave");
  CREATE INDEX "_bilder_v_version_lead_version_lead_src_idx" ON "_bilder_v" USING btree ("version_lead_src_id");
  CREATE INDEX "_bilder_v_version_hero_version_hero_src_idx" ON "_bilder_v" USING btree ("version_hero_src_id");
  CREATE INDEX "_bilder_v_version_portrait_version_portrait_src_idx" ON "_bilder_v" USING btree ("version_portrait_src_id");
  CREATE INDEX "_bilder_v_version_approach_version_approach_src_idx" ON "_bilder_v" USING btree ("version_approach_src_id");
  CREATE INDEX "_bilder_v_version_testimonials_version_testimonials_src_idx" ON "_bilder_v" USING btree ("version_testimonials_src_id");
  CREATE INDEX "_bilder_v_version_business_version_business_src_idx" ON "_bilder_v" USING btree ("version_business_src_id");
  CREATE INDEX "_bilder_v_version_process_version_process_src_idx" ON "_bilder_v" USING btree ("version_process_src_id");
  CREATE INDEX "_bilder_v_version_cta_version_cta_src_idx" ON "_bilder_v" USING btree ("version_cta_src_id");
  CREATE INDEX "_bilder_v_version_version__status_idx" ON "_bilder_v" USING btree ("version__status");
  CREATE INDEX "_bilder_v_created_at_idx" ON "_bilder_v" USING btree ("created_at");
  CREATE INDEX "_bilder_v_updated_at_idx" ON "_bilder_v" USING btree ("updated_at");
  CREATE INDEX "_bilder_v_latest_idx" ON "_bilder_v" USING btree ("latest");
  CREATE INDEX "_bilder_v_autosave_idx" ON "_bilder_v" USING btree ("autosave");
  CREATE INDEX "website__status_idx" ON "website" USING btree ("_status");
  CREATE INDEX "startseite__status_idx" ON "startseite" USING btree ("_status");
  CREATE INDEX "online_therapie__status_idx" ON "online_therapie" USING btree ("_status");
  CREATE INDEX "verhaltenstherapie__status_idx" ON "verhaltenstherapie" USING btree ("_status");
  CREATE INDEX "adhs_therapie__status_idx" ON "adhs_therapie" USING btree ("_status");
  CREATE INDEX "unternehmen__status_idx" ON "unternehmen" USING btree ("_status");
  CREATE INDEX "ueber_mich__status_idx" ON "ueber_mich" USING btree ("_status");
  CREATE INDEX "termin_buchen__status_idx" ON "termin_buchen" USING btree ("_status");
  CREATE INDEX "termine__status_idx" ON "termine" USING btree ("_status");
  CREATE INDEX "rechtliches__status_idx" ON "rechtliches" USING btree ("_status");
  CREATE INDEX "bilder__status_idx" ON "bilder" USING btree ("_status");`)

  // Content that existed before drafts was already live: mark it published, not draft.
  await db.execute(sql`
  UPDATE "website" SET "_status" = 'published';
  UPDATE "startseite" SET "_status" = 'published';
  UPDATE "online_therapie" SET "_status" = 'published';
  UPDATE "verhaltenstherapie" SET "_status" = 'published';
  UPDATE "adhs_therapie" SET "_status" = 'published';
  UPDATE "unternehmen" SET "_status" = 'published';
  UPDATE "ueber_mich" SET "_status" = 'published';
  UPDATE "termin_buchen" SET "_status" = 'published';
  UPDATE "termine" SET "_status" = 'published';
  UPDATE "rechtliches" SET "_status" = 'published';
  UPDATE "bilder" SET "_status" = 'published';
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_website_v_version_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_website_v_version_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_website_v_version_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_website_v_version_footer_legal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_website_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_welcome_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_adhs_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_services_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_services_groups_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_services_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_approach_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_business_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_business_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v_version_cta_band_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_startseite_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_header_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_header_glance_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_hilfe_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_angebot_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_kosten_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_pakete_groups_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_pakete_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_vorteile_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_start_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v_version_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_online_therapie_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v_version_header_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v_version_methoden_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v_version_hilfe_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v_version_pakete_items_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v_version_pakete_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v_version_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_verhaltenstherapie_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_header_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_verstehen_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_ablauf_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_pakete_items_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_pakete_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_geschichte_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v_version_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adhs_therapie_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_hero_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_challenges_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_mhfa_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_audiences_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_collaboration_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_course_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_course_goal_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_course_contents_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_formats_packages_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_formats_packages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_organisation_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v_version_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_unternehmen_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v_version_hero_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v_version_story_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v_version_adhs_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v_version_adhs_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v_version_qualifications_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v_version_work_style_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ueber_mich_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termin_buchen_v_version_page_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termin_buchen_v_version_page_start_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termin_buchen_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termine_v_version_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termine_v_version_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termine_v_version_closed_dates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_termine_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_rechtliches_v_version_impressum" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_rechtliches_v_version_datenschutz" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_rechtliches_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bilder_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_website_v_version_nav" CASCADE;
  DROP TABLE "_website_v_version_footer_columns_links" CASCADE;
  DROP TABLE "_website_v_version_footer_columns" CASCADE;
  DROP TABLE "_website_v_version_footer_legal" CASCADE;
  DROP TABLE "_website_v" CASCADE;
  DROP TABLE "_startseite_v_version_welcome_paragraphs" CASCADE;
  DROP TABLE "_startseite_v_version_adhs_bullets" CASCADE;
  DROP TABLE "_startseite_v_version_benefits_items" CASCADE;
  DROP TABLE "_startseite_v_version_services_items" CASCADE;
  DROP TABLE "_startseite_v_version_services_groups_items" CASCADE;
  DROP TABLE "_startseite_v_version_services_groups" CASCADE;
  DROP TABLE "_startseite_v_version_approach_items" CASCADE;
  DROP TABLE "_startseite_v_version_process_steps" CASCADE;
  DROP TABLE "_startseite_v_version_business_bullets" CASCADE;
  DROP TABLE "_startseite_v_version_business_stats" CASCADE;
  DROP TABLE "_startseite_v_version_testimonials_items" CASCADE;
  DROP TABLE "_startseite_v_version_cta_band_facts" CASCADE;
  DROP TABLE "_startseite_v" CASCADE;
  DROP TABLE "_online_therapie_v_version_header_actions" CASCADE;
  DROP TABLE "_online_therapie_v_version_header_glance_rows" CASCADE;
  DROP TABLE "_online_therapie_v_version_features" CASCADE;
  DROP TABLE "_online_therapie_v_version_hilfe_items" CASCADE;
  DROP TABLE "_online_therapie_v_version_angebot_items" CASCADE;
  DROP TABLE "_online_therapie_v_version_kosten_rows" CASCADE;
  DROP TABLE "_online_therapie_v_version_pakete_groups_rows" CASCADE;
  DROP TABLE "_online_therapie_v_version_pakete_groups" CASCADE;
  DROP TABLE "_online_therapie_v_version_vorteile_items" CASCADE;
  DROP TABLE "_online_therapie_v_version_start_steps" CASCADE;
  DROP TABLE "_online_therapie_v_version_faq_items" CASCADE;
  DROP TABLE "_online_therapie_v" CASCADE;
  DROP TABLE "_verhaltenstherapie_v_version_header_actions" CASCADE;
  DROP TABLE "_verhaltenstherapie_v_version_methoden_items" CASCADE;
  DROP TABLE "_verhaltenstherapie_v_version_hilfe_items" CASCADE;
  DROP TABLE "_verhaltenstherapie_v_version_pakete_items_bullets" CASCADE;
  DROP TABLE "_verhaltenstherapie_v_version_pakete_items" CASCADE;
  DROP TABLE "_verhaltenstherapie_v_version_faq_items" CASCADE;
  DROP TABLE "_verhaltenstherapie_v" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_header_actions" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_verstehen_paragraphs" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_ablauf_steps" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_pakete_items_bullets" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_pakete_items" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_geschichte_paragraphs" CASCADE;
  DROP TABLE "_adhs_therapie_v_version_faq_items" CASCADE;
  DROP TABLE "_adhs_therapie_v" CASCADE;
  DROP TABLE "_unternehmen_v_version_hero_actions" CASCADE;
  DROP TABLE "_unternehmen_v_version_challenges_items" CASCADE;
  DROP TABLE "_unternehmen_v_version_mhfa_bullets" CASCADE;
  DROP TABLE "_unternehmen_v_version_audiences_items" CASCADE;
  DROP TABLE "_unternehmen_v_version_collaboration_steps" CASCADE;
  DROP TABLE "_unternehmen_v_version_course_actions" CASCADE;
  DROP TABLE "_unternehmen_v_version_course_goal_bullets" CASCADE;
  DROP TABLE "_unternehmen_v_version_course_contents_items" CASCADE;
  DROP TABLE "_unternehmen_v_version_formats_packages_bullets" CASCADE;
  DROP TABLE "_unternehmen_v_version_formats_packages" CASCADE;
  DROP TABLE "_unternehmen_v_version_organisation_steps" CASCADE;
  DROP TABLE "_unternehmen_v_version_faq_items" CASCADE;
  DROP TABLE "_unternehmen_v" CASCADE;
  DROP TABLE "_ueber_mich_v_version_hero_actions" CASCADE;
  DROP TABLE "_ueber_mich_v_version_story_paragraphs" CASCADE;
  DROP TABLE "_ueber_mich_v_version_adhs_paragraphs" CASCADE;
  DROP TABLE "_ueber_mich_v_version_adhs_facts" CASCADE;
  DROP TABLE "_ueber_mich_v_version_qualifications_items" CASCADE;
  DROP TABLE "_ueber_mich_v_version_work_style_items" CASCADE;
  DROP TABLE "_ueber_mich_v" CASCADE;
  DROP TABLE "_termin_buchen_v_version_page_actions" CASCADE;
  DROP TABLE "_termin_buchen_v_version_page_start_steps" CASCADE;
  DROP TABLE "_termin_buchen_v" CASCADE;
  DROP TABLE "_termine_v_version_services" CASCADE;
  DROP TABLE "_termine_v_version_hours" CASCADE;
  DROP TABLE "_termine_v_version_closed_dates" CASCADE;
  DROP TABLE "_termine_v" CASCADE;
  DROP TABLE "_rechtliches_v_version_impressum" CASCADE;
  DROP TABLE "_rechtliches_v_version_datenschutz" CASCADE;
  DROP TABLE "_rechtliches_v" CASCADE;
  DROP TABLE "_bilder_v" CASCADE;
  DROP INDEX "website__status_idx";
  DROP INDEX "startseite__status_idx";
  DROP INDEX "online_therapie__status_idx";
  DROP INDEX "verhaltenstherapie__status_idx";
  DROP INDEX "adhs_therapie__status_idx";
  DROP INDEX "unternehmen__status_idx";
  DROP INDEX "ueber_mich__status_idx";
  DROP INDEX "termin_buchen__status_idx";
  DROP INDEX "termine__status_idx";
  DROP INDEX "rechtliches__status_idx";
  DROP INDEX "bilder__status_idx";
  ALTER TABLE "website" DROP COLUMN "_status";
  ALTER TABLE "startseite" DROP COLUMN "_status";
  ALTER TABLE "online_therapie" DROP COLUMN "_status";
  ALTER TABLE "verhaltenstherapie" DROP COLUMN "_status";
  ALTER TABLE "adhs_therapie" DROP COLUMN "_status";
  ALTER TABLE "unternehmen" DROP COLUMN "_status";
  ALTER TABLE "ueber_mich" DROP COLUMN "_status";
  ALTER TABLE "termin_buchen" DROP COLUMN "_status";
  ALTER TABLE "termine" DROP COLUMN "_status";
  ALTER TABLE "rechtliches" DROP COLUMN "_status";
  ALTER TABLE "bilder" DROP COLUMN "_status";
  DROP TYPE "public"."enum_website_status";
  DROP TYPE "public"."enum__website_v_version_status";
  DROP TYPE "public"."enum_startseite_status";
  DROP TYPE "public"."enum__startseite_v_version_status";
  DROP TYPE "public"."enum_online_therapie_status";
  DROP TYPE "public"."enum__online_therapie_v_version_status";
  DROP TYPE "public"."enum_verhaltenstherapie_status";
  DROP TYPE "public"."enum__verhaltenstherapie_v_version_status";
  DROP TYPE "public"."enum_adhs_therapie_status";
  DROP TYPE "public"."enum__adhs_therapie_v_version_status";
  DROP TYPE "public"."enum_unternehmen_status";
  DROP TYPE "public"."enum__unternehmen_v_version_status";
  DROP TYPE "public"."enum_ueber_mich_status";
  DROP TYPE "public"."enum__ueber_mich_v_version_status";
  DROP TYPE "public"."enum_termin_buchen_status";
  DROP TYPE "public"."enum__termin_buchen_v_version_status";
  DROP TYPE "public"."enum_termine_status";
  DROP TYPE "public"."enum__termine_v_version_services_group";
  DROP TYPE "public"."enum__termine_v_version_status";
  DROP TYPE "public"."enum_rechtliches_status";
  DROP TYPE "public"."enum__rechtliches_v_version_status";
  DROP TYPE "public"."enum_bilder_status";
  DROP TYPE "public"."enum__bilder_v_version_status";`)
}

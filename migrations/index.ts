import * as migration_20261218_093222_initial from './20261218_093222_initial';
import * as migration_20261218_094934_live_preview_drafts from './20261218_094934_live_preview_drafts';
import * as migration_20261218_101404_design_theme from './20261218_101404_design_theme';
import * as migration_20261218_110955_booking_requests from './20261218_110955_booking_requests';
import * as migration_20261218_130828_picker_booked from './20261218_130828_picker_booked';
import * as migration_20261218_150005_blocked_calendar from './20261218_150005_blocked_calendar';
import * as migration_20261218_153026_impressum_sections from './20261218_153026_impressum_sections';
import * as migration_20261218_153801_social_posts from './20261218_153801_social_posts';
import * as migration_20261218_164946_instagram from './20261218_164946_instagram';
import * as migration_20261218_171035_booking_emails from './20261218_171035_booking_emails';
import * as migration_20261218_171530_mail_active from './20261218_171530_mail_active';
import * as migration_20261218_172558_invoices from './20261218_172558_invoices';
import * as migration_20261218_173606_absender_ungendered from './20261218_173606_absender_ungendered';
import * as migration_20261218_190500_reset_dashboard_layout from './20261218_190500_reset_dashboard_layout';
import * as migration_20261219_174029_font_josefin_sans from './20261219_174029_font_josefin_sans';
import * as migration_20261219_174829_hero_cta_label from './20261219_174829_hero_cta_label';
import * as migration_20261219_180401_invoice_line_vat from './20261219_180401_invoice_line_vat';
import * as migration_20261219_193615_hero_closing_quote from './20261219_193615_hero_closing_quote';
import * as migration_20261219_194737_german_closing_quotes from './20261219_194737_german_closing_quotes';

export const migrations = [
  {
    up: migration_20261218_093222_initial.up,
    down: migration_20261218_093222_initial.down,
    name: '20261218_093222_initial',
  },
  {
    up: migration_20261218_094934_live_preview_drafts.up,
    down: migration_20261218_094934_live_preview_drafts.down,
    name: '20261218_094934_live_preview_drafts',
  },
  {
    up: migration_20261218_101404_design_theme.up,
    down: migration_20261218_101404_design_theme.down,
    name: '20261218_101404_design_theme',
  },
  {
    up: migration_20261218_110955_booking_requests.up,
    down: migration_20261218_110955_booking_requests.down,
    name: '20261218_110955_booking_requests',
  },
  {
    up: migration_20261218_130828_picker_booked.up,
    down: migration_20261218_130828_picker_booked.down,
    name: '20261218_130828_picker_booked',
  },
  {
    up: migration_20261218_150005_blocked_calendar.up,
    down: migration_20261218_150005_blocked_calendar.down,
    name: '20261218_150005_blocked_calendar',
  },
  {
    up: migration_20261218_153026_impressum_sections.up,
    down: migration_20261218_153026_impressum_sections.down,
    name: '20261218_153026_impressum_sections',
  },
  {
    up: migration_20261218_153801_social_posts.up,
    down: migration_20261218_153801_social_posts.down,
    name: '20261218_153801_social_posts',
  },
  {
    up: migration_20261218_164946_instagram.up,
    down: migration_20261218_164946_instagram.down,
    name: '20261218_164946_instagram',
  },
  {
    up: migration_20261218_171035_booking_emails.up,
    down: migration_20261218_171035_booking_emails.down,
    name: '20261218_171035_booking_emails',
  },
  {
    up: migration_20261218_171530_mail_active.up,
    down: migration_20261218_171530_mail_active.down,
    name: '20261218_171530_mail_active',
  },
  {
    up: migration_20261218_172558_invoices.up,
    down: migration_20261218_172558_invoices.down,
    name: '20261218_172558_invoices',
  },
  {
    up: migration_20261218_173606_absender_ungendered.up,
    down: migration_20261218_173606_absender_ungendered.down,
    name: '20261218_173606_absender_ungendered',
  },
  {
    up: migration_20261218_190500_reset_dashboard_layout.up,
    down: migration_20261218_190500_reset_dashboard_layout.down,
    name: '20261218_190500_reset_dashboard_layout',
  },
  {
    up: migration_20261219_174029_font_josefin_sans.up,
    down: migration_20261219_174029_font_josefin_sans.down,
    name: '20261219_174029_font_josefin_sans',
  },
  {
    up: migration_20261219_174829_hero_cta_label.up,
    down: migration_20261219_174829_hero_cta_label.down,
    name: '20261219_174829_hero_cta_label',
  },
  {
    up: migration_20261219_180401_invoice_line_vat.up,
    down: migration_20261219_180401_invoice_line_vat.down,
    name: '20261219_180401_invoice_line_vat',
  },
  {
    up: migration_20261219_193615_hero_closing_quote.up,
    down: migration_20261219_193615_hero_closing_quote.down,
    name: '20261219_193615_hero_closing_quote',
  },
  {
    up: migration_20261219_194737_german_closing_quotes.up,
    down: migration_20261219_194737_german_closing_quotes.down,
    name: '20261219_194737_german_closing_quotes'
  },
];

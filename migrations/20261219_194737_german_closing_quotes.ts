import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ueber_mich" ALTER COLUMN "meta_description" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders“ fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "ueber_mich" ALTER COLUMN "hero_lede" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders“ fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "ueber_mich" ALTER COLUMN "adhs_quote" SET DEFAULT 'Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?“ und wie befreiend es sein kann, sich endlich zu verstehen.';
  ALTER TABLE "_ueber_mich_v" ALTER COLUMN "version_meta_description" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders“ fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "_ueber_mich_v" ALTER COLUMN "version_hero_lede" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders“ fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "_ueber_mich_v" ALTER COLUMN "version_adhs_quote" SET DEFAULT 'Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?“ und wie befreiend es sein kann, sich endlich zu verstehen.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ueber_mich" ALTER COLUMN "meta_description" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "ueber_mich" ALTER COLUMN "hero_lede" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "ueber_mich" ALTER COLUMN "adhs_quote" SET DEFAULT 'Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?" und wie befreiend es sein kann, sich endlich zu verstehen.';
  ALTER TABLE "_ueber_mich_v" ALTER COLUMN "version_meta_description" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "_ueber_mich_v" ALTER COLUMN "version_hero_lede" SET DEFAULT 'Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.';
  ALTER TABLE "_ueber_mich_v" ALTER COLUMN "version_adhs_quote" SET DEFAULT 'Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?" und wie befreiend es sein kann, sich endlich zu verstehen.';`)
}

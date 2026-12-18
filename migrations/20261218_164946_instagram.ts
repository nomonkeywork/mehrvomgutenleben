import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "instagram" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"token" varchar,
  	"username" varchar,
  	"expires_at" timestamp(3) with time zone,
  	"user_id" varchar,
  	"refreshed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "instagram" CASCADE;`)
}

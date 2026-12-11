CREATE TYPE "room_type" AS ENUM('dm,group');--> statement-breakpoint
ALTER TABLE "messages" DROP CONSTRAINT "messages_room_id_users_id_fkey";--> statement-breakpoint
DROP INDEX "messages_room_id_id_idx";--> statement-breakpoint
ALTER TABLE "rooms" ADD COLUMN "type" "room_type" NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ADD COLUMN "dm_key" text;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "name" DROP NOT NULL;--> statement-breakpoint
CREATE INDEX "messages_room_id_idx" ON "messages" ("room_id","id");--> statement-breakpoint
CREATE UNIQUE INDEX "room_dmkey_idx" ON "rooms" ("dm_key");--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_room_id_rooms_id_fkey" FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE CASCADE;
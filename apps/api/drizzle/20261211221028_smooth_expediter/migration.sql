ALTER TABLE "rooms" ALTER COLUMN "type" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "room_type";--> statement-breakpoint
CREATE TYPE "room_type" AS ENUM('dm', 'group');--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "type" SET DATA TYPE "room_type" USING "type"::"room_type";--> statement-breakpoint
CREATE INDEX "messages_author_id_idx" ON "messages" ("author_Id");
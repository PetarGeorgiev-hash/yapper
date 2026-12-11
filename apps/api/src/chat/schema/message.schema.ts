import { index, pgTable, text, uuid } from 'drizzle-orm/pg-core';
import { at, uuidV7 } from '../../db/common.js';
import { users } from '../../users/schema/users.schema.js';
import { rooms } from './room.schema.js';

export const messages = pgTable(
  'messages',
  {
    id: uuidV7(),
    authorId: uuid('author_Id').references(() => users.id, {
      onDelete: 'cascade',
    }),
    roomId: uuid('room_id').references(() => rooms.id, {
      onDelete: 'cascade',
    }),
    message: text('message').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at'),
  },
  (table) => [
    index('messages_room_id_idx').on(table.roomId, table.id),
    index('messages_author_id_idx').on(table.authorId),
  ],
);

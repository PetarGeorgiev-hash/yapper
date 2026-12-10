import { index, pgTable, primaryKey, text, uuid } from 'drizzle-orm/pg-core';
import { at, uuidV7 } from '../../db/common.js';
import { users } from '../../users/schema/users.schema.js';

export const rooms = pgTable('rooms', {
  id: uuidV7(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const roomMembers = pgTable(
  'roomMembers',
  {
    roomId: uuid('room_id')
      .notNull()
      .references(() => rooms.id, { onDelete: 'cascade' }),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
  },
  (table) => [
    primaryKey({ columns: [table.roomId, table.userId] }),
    index('room_members_user_id_idx').on(table.userId),
  ],
);

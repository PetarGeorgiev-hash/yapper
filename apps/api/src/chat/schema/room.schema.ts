import {
  index,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { at, uuidV7 } from '../../db/common.js';
import { users } from '../../users/schema/users.schema.js';

export const roomType = pgEnum('room_type', ['dm', 'group']);

export const rooms = pgTable(
  'rooms',
  {
    id: uuidV7(),
    name: text('name'),
    roomType: roomType('type').notNull(),
    dmKey: text('dm_key'),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) => [uniqueIndex('room_dmkey_idx').on(table.dmKey)],
);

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

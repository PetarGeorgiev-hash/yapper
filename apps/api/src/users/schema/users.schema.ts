import { pgTable, text } from 'drizzle-orm/pg-core';
import { at, uuidV7 } from '../../db/common.js';

export const users = pgTable('users', {
  id: uuidV7(),
  email: text('email').notNull().unique(),
  username: text('username').notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

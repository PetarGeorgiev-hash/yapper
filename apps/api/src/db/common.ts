import { sql } from 'drizzle-orm';
import { timestamp, uuid } from 'drizzle-orm/pg-core';

export const at = (name: string) =>
  timestamp(name, { withTimezone: true, mode: 'date' });

export const uuidV7 = () =>
  uuid('id')
    .primaryKey()
    .default(sql`uuidv7()`);

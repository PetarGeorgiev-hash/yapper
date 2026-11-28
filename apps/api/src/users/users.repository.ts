import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { User } from '@yapper/shared';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from './schema/users.schema.js';
import { eq } from 'drizzle-orm';

@Injectable()
export class UsersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async create(
    email: string,
    username: string,
    passwordHash: string,
  ): Promise<User | null> {
    const [user] = await this.db
      .insert(users)
      .values({ email, username, passwordHash })
      .onConflictDoNothing({ target: users.email })
      .returning(columns);

    return user ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, normalize(email)));
    return user ?? null;
  }

  async findById(id: string): Promise<User | null> {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user ?? null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.username, username));
    return user ?? null;
  }

  async findCredentials(
    email: string,
  ): Promise<{ user: User; passwordHash: string } | null> {
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, normalize(email)));

    if (!row) return null;

    const { passwordHash, ...user } = row;
    return { user, passwordHash };
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await this.db.update(users).set({ passwordHash }).where(eq(users.id, id));
  }
}

const columns = {
  id: users.id,
  username: users.username,
  email: users.email,
  createdAt: users.createdAt,
};

const normalize = (email: string) =>
  email.trim().normalize('NFC').toLowerCase();

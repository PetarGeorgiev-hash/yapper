import { ConflictException, Injectable } from '@nestjs/common';
import { UsersRepository } from '../../users/users.repository.js';
import { PasswordHasher } from '@nestjs/authentication';
import { User } from '@yapper/shared';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(
    email: string,
    username: string,
    password: string,
  ): Promise<User> {
    const user = await this.usersRepository.create(
      email,
      username,
      await this.passwordHasher.hash(password),
    );
    if (!user) {
      throw new ConflictException('Email already registered');
    }
    return user;
  }

  async verify(email: string, password: string): Promise<User | null> {
    const found = await this.usersRepository.findCredentials(email);
    const valid = await this.passwordHasher.verify(
      password,
      found?.passwordHash,
    );
    if (!valid || !found) {
      return null;
    }
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.usersRepository.updatePasswordHash(
        found.user.id,
        await this.passwordHasher.hash(password),
      );
    }
    return found.user;
  }
}

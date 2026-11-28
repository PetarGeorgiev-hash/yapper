import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials/credentials.service.js';
import { JwtAuth } from './providers/jwt-auth.provider.js';
import { SessionAuth } from './providers/session-auth.providers.js';
import { AuthRepository } from './auth.repository.js';
import { UsersRepository } from '../users/users.repository.js';

@Module({
  controllers: [AuthController],
  providers: [
    SessionAuth,
    JwtAuth,
    CredentialsService,
    AuthRepository,
    UsersRepository,
  ],
})
export class AuthModule {}

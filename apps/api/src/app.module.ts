import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { Env, envSchema } from './config.js';
import { drizzle } from 'drizzle-orm/node-postgres';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthenticationModule } from '@nestjs/authentication';
import {
  minutes,
  normalizeIp,
  ThrottlerGuard,
  ThrottlerModule,
} from '@nestjs/throttler';
import { accountEmail } from './auth/helpers/account-mail.js';
import { ChatModule } from './chat/chat.module.js';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) => !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) => `${accountEmail(req)}|${normalizeIp(req.ip)}`,
      },
    ]),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    UsersModule,
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        session: {
          trustedOrigins: config.get('CORS_ORIGINS', { infer: true }),
          absoluteTtl: '40d', // signed out after 14 days, however active
          idleTtl: '14d', // or after 3 days without a request
        },
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'yapper-api',
          audience: 'yapper-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    AuthModule,
    ChatModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}

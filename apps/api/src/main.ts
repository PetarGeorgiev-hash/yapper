import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';
import { Env } from './config.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConsoleLogger, VersioningType } from '@nestjs/common';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create<NestNodeApplication>(
  AppModule,
  new NodeAdapter(),
  {
    logger: new ConsoleLogger({
      json: production,
      redact: ['password', 'authorization', 'accessToken', 'refreshToken'],
    }),
  },
);
app.useSecurityHeaders();

app.enableShutdownHooks();

app.setGlobalPrefix('api');

app.enableVersioning({
  type: VersioningType.URI,
  defaultVersion: '1',
  prefix: 'v',
});

const config = app.get<ConfigService<Env, true>>(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

const document = new DocumentBuilder()
  .setTitle('Yapper API')
  .setVersion('1.0')
  .addBearerAuth()
  .addSecurityRequirements('bearer')
  .build();
SwaggerModule.setup('api/docs', app, () =>
  SwaggerModule.createDocument(app, document),
);

await app.listen(config.get('PORT', { infer: true }));

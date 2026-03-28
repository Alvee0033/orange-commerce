import 'reflect-metadata';

import { ClassSerializerInterceptor, ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';

import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseEnvelopeInterceptor } from './common/interceptors/response-envelope.interceptor';
import { TrimStringsPipe } from './common/pipes/trim-strings.pipe';
import { buildSwaggerDocument } from './config/docs.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });

  const port = Number(process.env.PORT ?? 4000);
  const prefix = process.env.API_PREFIX ?? 'api';
  const version = process.env.APP_VERSION ?? '1';
  const origin = process.env.CORS_ORIGIN ?? 'http://localhost:3000';

  app.enableCors({
    origin: origin.split(',').map((item) => item.trim()),
    credentials: true,
  });
  app.setGlobalPrefix(prefix);
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: version,
  });
  app.useGlobalPipes(
    new TrimStringsPipe(),
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector)),
    new ResponseEnvelopeInterceptor(),
  );

  buildSwaggerDocument(app, { prefix, version });

  await app.listen(port);
}

bootstrap();

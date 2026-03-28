import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function buildSwaggerDocument(
  app: INestApplication,
  config: {
    prefix: string;
    version: string;
  },
) {
  const document = new DocumentBuilder()
    .setTitle(process.env.APP_NAME ?? 'Orange Commerce API')
    .setDescription('Enterprise modular commerce backend built with NestJS')
    .setVersion(config.version)
    .addTag('health')
    .addTag('auth')
    .addTag('users')
    .addTag('catalog')
    .addTag('inventory')
    .addTag('cart')
    .addTag('orders')
    .addTag('payments')
    .addTag('shipping')
    .addTag('promotions')
    .build();

  SwaggerModule.setup(`${config.prefix}/docs`, app, SwaggerModule.createDocument(app, document));
}

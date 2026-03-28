"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSwaggerDocument = buildSwaggerDocument;
const swagger_1 = require("@nestjs/swagger");
function buildSwaggerDocument(app, config) {
    const document = new swagger_1.DocumentBuilder()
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
    swagger_1.SwaggerModule.setup(`${config.prefix}/docs`, app, swagger_1.SwaggerModule.createDocument(app, document));
}

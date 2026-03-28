"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const response_envelope_interceptor_1 = require("./common/interceptors/response-envelope.interceptor");
const trim_strings_pipe_1 = require("./common/pipes/trim-strings.pipe");
const docs_config_1 = require("./config/docs.config");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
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
        type: common_1.VersioningType.URI,
        defaultVersion: version,
    });
    app.useGlobalPipes(new trim_strings_pipe_1.TrimStringsPipe(), new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    app.useGlobalInterceptors(new common_1.ClassSerializerInterceptor(app.get(core_1.Reflector)), new response_envelope_interceptor_1.ResponseEnvelopeInterceptor());
    (0, docs_config_1.buildSwaggerDocument)(app, { prefix, version });
    await app.listen(port);
}
bootstrap();

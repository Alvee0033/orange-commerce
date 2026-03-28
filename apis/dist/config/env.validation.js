"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnv = validateEnv;
function validateEnv(input) {
    const env = {
        NODE_ENV: (input.NODE_ENV ?? 'development'),
        PORT: Number(input.PORT ?? 4000),
        APP_NAME: input.APP_NAME ?? 'Orange Commerce API',
        APP_VERSION: input.APP_VERSION ?? '1',
        API_PREFIX: input.API_PREFIX ?? 'api',
        CORS_ORIGIN: input.CORS_ORIGIN ?? 'http://localhost:3000',
    };
    if (Number.isNaN(env.PORT) || env.PORT <= 0) {
        throw new Error('PORT must be a positive number');
    }
    return env;
}

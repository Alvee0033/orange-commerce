type EnvShape = {
  NODE_ENV: 'development' | 'test' | 'production';
  PORT: number;
  APP_NAME: string;
  APP_VERSION: string;
  API_PREFIX: string;
  CORS_ORIGIN: string;
};

export function validateEnv(input: Record<string, unknown>): EnvShape {
  const env: EnvShape = {
    NODE_ENV: ((input.NODE_ENV as string) ?? 'development') as EnvShape['NODE_ENV'],
    PORT: Number(input.PORT ?? 4000),
    APP_NAME: (input.APP_NAME as string) ?? 'Orange Commerce API',
    APP_VERSION: (input.APP_VERSION as string) ?? '1',
    API_PREFIX: (input.API_PREFIX as string) ?? 'api',
    CORS_ORIGIN: (input.CORS_ORIGIN as string) ?? 'http://localhost:3000',
  };

  if (Number.isNaN(env.PORT) || env.PORT <= 0) {
    throw new Error('PORT must be a positive number');
  }

  return env;
}

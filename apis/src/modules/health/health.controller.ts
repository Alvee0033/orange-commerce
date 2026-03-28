import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller({ path: 'health', version: '1' })
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: process.env.APP_NAME ?? 'Orange Commerce API',
      environment: process.env.NODE_ENV ?? 'development',
    };
  }

  @Get('ready')
  getReadiness() {
    return {
      ready: true,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}

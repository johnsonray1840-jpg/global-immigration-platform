import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Global Citizen Solutions API is online';
  }

  getHealthStatus() {
    return {
      status: 'ok',
      service: 'Global Citizen Solutions API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }
}

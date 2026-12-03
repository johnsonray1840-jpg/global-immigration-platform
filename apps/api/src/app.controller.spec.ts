import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('health & root', () => {
    it('should return healthy service status on root', () => {
      const result = appController.getRoot();
      expect(result.status).toBe('ok');
      expect(result.service).toBe('Global Citizen Solutions API');
      expect(result.timestamp).toBeDefined();
    });

    it('should return healthy service status on /health', () => {
      const result = appController.getHealth();
      expect(result.status).toBe('ok');
      expect(result.version).toBe('1.0.0');
    });
  });
});

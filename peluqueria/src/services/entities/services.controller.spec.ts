import { Test, TestingModule } from '@nestjs/testing';
import { ServiceController } from './services.controller';
import { ServiceService } from './services.service';

describe('ServiceController', () => {
  let controller: ServiceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServiceController],
      providers: [{ provide: ServiceService, useValue: {} }],
    }).compile();

    controller = module.get<ServiceController>(ServiceController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

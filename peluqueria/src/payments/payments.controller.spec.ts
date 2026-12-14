import { Test, TestingModule } from '@nestjs/testing';
import { PaymentController } from './payments.controller';
import { PaymentService } from './payments.service';

describe('PaymentController', () => {
  let controller: PaymentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PaymentController],
      providers: [{ provide: PaymentService, useValue: {} }],
    }).compile();

    controller = module.get<PaymentController>(PaymentController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

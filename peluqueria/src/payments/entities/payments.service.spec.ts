import { Test, TestingModule } from '@nestjs/testing';
import { PaymentService } from './payments.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('PaymentService', () => {
  let service: PaymentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PaymentService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<PaymentService>(PaymentService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

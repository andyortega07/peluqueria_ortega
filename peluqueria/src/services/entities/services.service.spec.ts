import { Test, TestingModule } from '@nestjs/testing';
import { ServiceService } from './services.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('ServiceService', () => {
  let service: ServiceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ServiceService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<ServiceService>(ServiceService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

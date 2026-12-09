import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeServiceService } from './employee-services.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('EmployeeServiceService', () => {
  let service: EmployeeServiceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmployeeServiceService,
        { provide: PrismaService, useValue: {} },
      ],
    }).compile();

    service = module.get<EmployeeServiceService>(EmployeeServiceService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

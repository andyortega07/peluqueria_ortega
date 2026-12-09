import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeService } from './employees.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeeService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<EmployeeService>(EmployeeService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

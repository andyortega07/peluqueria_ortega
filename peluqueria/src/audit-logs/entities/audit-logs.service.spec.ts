import { Test, TestingModule } from '@nestjs/testing';
import { AuditLogService } from './audit-logs.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('AuditLogService', () => {
  let service: AuditLogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuditLogService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<AuditLogService>(AuditLogService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

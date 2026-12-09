import { Test, TestingModule } from '@nestjs/testing';
import { AuditLogController } from './audit-logs.controller';
import { AuditLogService } from './audit-logs.service';

describe('AuditLogController', () => {
  let controller: AuditLogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuditLogController],
      providers: [{ provide: AuditLogService, useValue: {} }],
    }).compile();

    controller = module.get<AuditLogController>(AuditLogController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

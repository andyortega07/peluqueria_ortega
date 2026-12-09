import { Test, TestingModule } from '@nestjs/testing';
import { PermissionService } from './permissions.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('PermissionService', () => {
  let service: PermissionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PermissionService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<PermissionService>(PermissionService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

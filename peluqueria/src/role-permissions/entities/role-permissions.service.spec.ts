import { Test, TestingModule } from '@nestjs/testing';
import { RolePermissionService } from './role-permissions.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('RolePermissionService', () => {
  let service: RolePermissionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolePermissionService,
        { provide: PrismaService, useValue: {} },
      ],
    }).compile();

    service = module.get<RolePermissionService>(RolePermissionService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

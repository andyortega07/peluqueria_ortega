import { Test, TestingModule } from '@nestjs/testing';
import { RoleService } from './roles.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('RoleService', () => {
  let service: RoleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RoleService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<RoleService>(RoleService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

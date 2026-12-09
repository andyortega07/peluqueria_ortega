import { Test, TestingModule } from '@nestjs/testing';
import { UserRoleService } from './user-roles.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('UserRoleService', () => {
  let service: UserRoleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserRoleService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<UserRoleService>(UserRoleService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

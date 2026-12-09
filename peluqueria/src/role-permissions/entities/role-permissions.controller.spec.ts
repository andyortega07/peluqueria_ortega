import { Test, TestingModule } from '@nestjs/testing';
import { RolePermissionController } from './role-permissions.controller';
import { RolePermissionService } from './role-permissions.service';

describe('RolePermissionController', () => {
  let controller: RolePermissionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolePermissionController],
      providers: [{ provide: RolePermissionService, useValue: {} }],
    }).compile();

    controller = module.get<RolePermissionController>(RolePermissionController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { UserRoleController } from './user-roles.controller';
import { UserRoleService } from './user-roles.service';

describe('UserRoleController', () => {
  let controller: UserRoleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserRoleController],
      providers: [{ provide: UserRoleService, useValue: {} }],
    }).compile();

    controller = module.get<UserRoleController>(UserRoleController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

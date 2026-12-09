import { Test, TestingModule } from '@nestjs/testing';
import { RoleController } from './roles.controller';
import { RoleService } from './roles.service';

describe('RoleController', () => {
  let controller: RoleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RoleController],
      providers: [{ provide: RoleService, useValue: {} }],
    }).compile();

    controller = module.get<RoleController>(RoleController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

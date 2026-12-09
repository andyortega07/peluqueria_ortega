import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeController } from './employees.controller';
import { EmployeeService } from './employees.service';

describe('EmployeeController', () => {
  let controller: EmployeeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeeController],
      providers: [{ provide: EmployeeService, useValue: {} }],
    }).compile();

    controller = module.get<EmployeeController>(EmployeeController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

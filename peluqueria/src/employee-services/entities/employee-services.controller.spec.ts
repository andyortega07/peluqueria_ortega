import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeServiceController } from './employee-services.controller';
import { EmployeeServiceService } from './employee-services.service';

describe('EmployeeServiceController', () => {
  let controller: EmployeeServiceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeeServiceController],
      providers: [{ provide: EmployeeServiceService, useValue: {} }],
    }).compile();

    controller = module.get<EmployeeServiceController>(
      EmployeeServiceController,
    );
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

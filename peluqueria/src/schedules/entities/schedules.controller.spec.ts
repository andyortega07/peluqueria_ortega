import { Test, TestingModule } from '@nestjs/testing';
import { ScheduleController } from './schedules.controller';
import { ScheduleService } from './schedules.service';

describe('ScheduleController', () => {
  let controller: ScheduleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScheduleController],
      providers: [{ provide: ScheduleService, useValue: {} }],
    }).compile();

    controller = module.get<ScheduleController>(ScheduleController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

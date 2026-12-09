import { Test, TestingModule } from '@nestjs/testing';
import { ScheduleService } from './schedules.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('ScheduleService', () => {
  let service: ScheduleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScheduleService, { provide: PrismaService, useValue: {} }],
    }).compile();

    service = module.get<ScheduleService>(ScheduleService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });
});

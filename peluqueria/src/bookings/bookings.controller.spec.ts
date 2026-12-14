import { Test, TestingModule } from '@nestjs/testing';
import { BookingController } from './bookings.controller';
import { BookingService } from './bookings.service';

describe('BookingController', () => {
  let controller: BookingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
      providers: [{ provide: BookingService, useValue: {} }],
    }).compile();

    controller = module.get<BookingController>(BookingController);
  });

  it('is defined', () => {
    expect(controller).toBeDefined();
  });
});

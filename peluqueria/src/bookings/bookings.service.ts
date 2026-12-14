import { Injectable } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.booking.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
    });
  }

  findOne(id: number) {
    return this.prisma.booking.findUnique({
      where: { id: id },
    });
  }

  create(dto: CreateBookingDto) {
    return this.prisma.booking.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(id: number, dto: UpdateBookingDto) {
    return this.prisma.booking.update({
      where: { id: id },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(id: number) {
    return this.prisma.booking.update({
      where: { id: id },
      data: { deleted_at: new Date() },
    });
  }
}

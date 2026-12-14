import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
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
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true } },
            employee: true,
            service: true,
            payments: true,
            rescheduled_to: true,
          }
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.booking.findFirst({
      where: { id: BigInt(id), deleted_at: null },
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true } },
            employee: true,
            service: true,
            payments: true,
            rescheduled_to: true,
          }
    });
    if (record === null) throw new NotFoundException('Reserva no encontrado');
    return record;
  }

  create(dto: CreateBookingDto) {
    return this.prisma.booking.create({
      data: toPrismaData(dto) as Prisma.BookingUncheckedCreateInput,
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true } },
            employee: true,
            service: true,
            payments: true,
            rescheduled_to: true,
          }
    });
  }

  async update(id: string, dto: UpdateBookingDto) {
    await this.findOne(id);
    return this.prisma.booking.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.BookingUncheckedUpdateInput,
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true } },
            employee: true,
            service: true,
            payments: true,
            rescheduled_to: true,
          }
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.booking.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Reserva eliminado correctamente' };
  }
}


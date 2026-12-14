import { Injectable } from '@nestjs/common';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ScheduleService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.schedule.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
    });
  }

  findOne(id: number) {
    return this.prisma.schedule.findUnique({
      where: { id: id },
    });
  }

  create(dto: CreateScheduleDto) {
    return this.prisma.schedule.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(id: number, dto: UpdateScheduleDto) {
    return this.prisma.schedule.update({
      where: { id: id },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(id: number) {
    return this.prisma.schedule.update({
      where: { id: id },
      data: { deleted_at: new Date() },
    });
  }
}

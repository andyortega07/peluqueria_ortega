import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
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
      include: { employee: true }
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.schedule.findFirst({
      where: { id: BigInt(id), deleted_at: null },
      include: { employee: true }
    });
    if (record === null) throw new NotFoundException('Horario no encontrado');
    return record;
  }

  create(dto: CreateScheduleDto) {
    return this.prisma.schedule.create({
      data: toPrismaData(dto) as Prisma.ScheduleUncheckedCreateInput,
      include: { employee: true }
    });
  }

  async update(id: string, dto: UpdateScheduleDto) {
    await this.findOne(id);
    return this.prisma.schedule.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.ScheduleUncheckedUpdateInput,
      include: { employee: true }
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.schedule.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Horario eliminado correctamente' };
  }
}


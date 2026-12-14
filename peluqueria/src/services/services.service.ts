import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.service.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
      include: { employee_services: { include: { employee: true } } }
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.service.findFirst({
      where: { id: BigInt(id), deleted_at: null },
      include: { employee_services: { include: { employee: true } } }
    });
    if (record === null) throw new NotFoundException('Servicio no encontrado');
    return record;
  }

  create(dto: CreateServiceDto) {
    return this.prisma.service.create({
      data: toPrismaData(dto) as Prisma.ServiceUncheckedCreateInput,
      include: { employee_services: { include: { employee: true } } }
    });
  }

  async update(id: string, dto: UpdateServiceDto) {
    await this.findOne(id);
    return this.prisma.service.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.ServiceUncheckedUpdateInput,
      include: { employee_services: { include: { employee: true } } }
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.service.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Servicio eliminado correctamente' };
  }
}


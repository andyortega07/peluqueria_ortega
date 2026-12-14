import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EmployeeService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.employee.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,

    });
  }

  async findOne(id: string) {
    const record = await this.prisma.employee.findFirst({
      where: { id: BigInt(id), deleted_at: null },

    });
    if (record === null) throw new NotFoundException('Empleado no encontrado');
    return record;
  }

  create(dto: CreateEmployeeDto) {
    return this.prisma.employee.create({
      data: toPrismaData(dto) as Prisma.EmployeeUncheckedCreateInput,

    });
  }

  async update(id: string, dto: UpdateEmployeeDto) {
    return this.prisma.employee.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.EmployeeUncheckedUpdateInput,

    });
  }

  async remove(id: string) {
    await this.prisma.employee.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Empleado eliminado correctamente' };
  }
}


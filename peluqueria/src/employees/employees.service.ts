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
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true, is_active: true } },
            employee_services: { include: { service: true } },
            schedules: true,
          }
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.employee.findFirst({
      where: { id: BigInt(id), deleted_at: null },
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true, is_active: true } },
            employee_services: { include: { service: true } },
            schedules: true,
          }
    });
    if (record === null) throw new NotFoundException('Empleado no encontrado');
    return record;
  }

  create(dto: CreateEmployeeDto) {
    return this.prisma.employee.create({
      data: toPrismaData(dto) as Prisma.EmployeeUncheckedCreateInput,
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true, is_active: true } },
            employee_services: { include: { service: true } },
            schedules: true,
          }
    });
  }

  async update(id: string, dto: UpdateEmployeeDto) {
    await this.findOne(id);
    return this.prisma.employee.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.EmployeeUncheckedUpdateInput,
      include: {
            user: { select: { id: true, first_name: true, last_name: true, email: true, is_active: true } },
            employee_services: { include: { service: true } },
            schedules: true,
          }
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.employee.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Empleado eliminado correctamente' };
  }
}


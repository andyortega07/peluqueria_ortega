import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateEmployeeServiceDto } from './dto/create-employee-service.dto';
import { UpdateEmployeeServiceDto } from './dto/update-employee-service.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EmployeeServiceService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.employeeService.findMany({
      orderBy: [{ employee_id: 'asc' }, { service_id: 'asc' }],
      take: 100,
      include: { employee: true, service: true },
    });
  }

  async findOne(ids: string[]) {
    const [firstId, secondId] = ids;
    const record = await this.prisma.employeeService.findUnique({
      where: {
        employee_id_service_id: {
          employee_id: BigInt(firstId),
          service_id: BigInt(secondId),
        },
      },
      include: { employee: true, service: true },
    });
    if (record === null) throw new NotFoundException('Servicio del empleado no encontrado');
    return record;
  }

  create(dto: CreateEmployeeServiceDto) {
    return this.prisma.employeeService.create({
      data: toPrismaData(dto) as Prisma.EmployeeServiceUncheckedCreateInput,
      include: { employee: true, service: true },
    });
  }

  async update(ids: string[], dto: UpdateEmployeeServiceDto) {
    const [firstId, secondId] = ids;
    await this.findOne(ids);
    return this.prisma.employeeService.update({
      where: {
        employee_id_service_id: {
          employee_id: BigInt(firstId),
          service_id: BigInt(secondId),
        },
      },
      data: toPrismaData(dto) as Prisma.EmployeeServiceUncheckedUpdateInput,
      include: { employee: true, service: true },
    });
  }

  async remove(ids: string[]) {
    const [firstId, secondId] = ids;
    await this.findOne(ids);
    await this.prisma.employeeService.delete({
      where: {
        employee_id_service_id: {
          employee_id: BigInt(firstId),
          service_id: BigInt(secondId),
        },
      },
    });
    return { message: 'Servicio del empleado eliminado correctamente' };
  }
}


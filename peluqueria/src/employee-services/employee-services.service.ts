import { Injectable } from '@nestjs/common';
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
    });
  }

  findServicesForEmployee(employeeId: number) {
    return this.prisma.employeeService.findMany({
      where: { employee_id: employeeId },
      include: { service: true },
    });
  }

  findOne(ids: number[]) {
    const [firstId, secondId] = ids;
    return this.prisma.employeeService.findUnique({
      where: {
        employee_id_service_id: {
          employee_id: firstId,
          service_id: secondId,
        },
      },
    });
  }

  create(dto: CreateEmployeeServiceDto) {
    return this.prisma.employeeService.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(ids: number[], dto: UpdateEmployeeServiceDto) {
    const [firstId, secondId] = ids;
    return this.prisma.employeeService.update({
      where: {
        employee_id_service_id: {
          employee_id: firstId,
          service_id: secondId,
        },
      },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(ids: number[]) {
    const [firstId, secondId] = ids;
    return this.prisma.employeeService.delete({
      where: {
        employee_id_service_id: {
          employee_id: firstId,
          service_id: secondId,
        },
      },
    });
  }
}

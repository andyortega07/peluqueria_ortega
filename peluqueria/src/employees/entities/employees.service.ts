import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EmployeeService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, {
      model: 'employee',
      softDelete: true,
      include: {
        user: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true,
            is_active: true,
          },
        },
        employee_services: { include: { service: true } },
        schedules: true,
      },
    });
  }
}

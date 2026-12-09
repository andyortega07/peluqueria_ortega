import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EmployeeServiceService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, {
      model: 'employeeService',
      idFields: ['employee_id', 'service_id'],
      include: { employee: true, service: true },
    });
  }
}

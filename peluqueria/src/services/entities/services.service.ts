import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ServiceService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, {
      model: 'service',
      softDelete: true,
      include: { employee_services: { include: { employee: true } } },
    });
  }
}

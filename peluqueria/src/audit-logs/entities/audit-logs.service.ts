import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditLogService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, {
      model: 'auditLog',
      include: {
        actor_user: {
          select: { id: true, first_name: true, last_name: true, email: true },
        },
        actor_employee: true,
      },
    });
  }
}

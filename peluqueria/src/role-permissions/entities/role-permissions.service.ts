import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class RolePermissionService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, {
      model: 'rolePermission',
      idFields: ['role_id', 'permission_id'],
    });
  }
}

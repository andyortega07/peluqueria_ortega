import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UserRoleService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, { model: 'userRole', idFields: ['user_id', 'role_id'] });
  }
}

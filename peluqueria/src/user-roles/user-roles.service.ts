import { Injectable } from '@nestjs/common';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserRoleService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.userRole.findMany({
      orderBy: [{ user_id: 'asc' }, { role_id: 'asc' }],
      take: 100,
    });
  }

  findOne(ids: number[]) {
    const [firstId, secondId] = ids;
    return this.prisma.userRole.findUnique({
      where: {
        user_id_role_id: {
          user_id: firstId,
          role_id: secondId,
        },
      },
    });
  }

  create(dto: CreateUserRoleDto) {
    return this.prisma.userRole.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(ids: number[], dto: UpdateUserRoleDto) {
    const [firstId, secondId] = ids;
    return this.prisma.userRole.update({
      where: {
        user_id_role_id: {
          user_id: firstId,
          role_id: secondId,
        },
      },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(ids: number[]) {
    const [firstId, secondId] = ids;
    return this.prisma.userRole.delete({
      where: {
        user_id_role_id: {
          user_id: firstId,
          role_id: secondId,
        },
      },
    });
  }
}

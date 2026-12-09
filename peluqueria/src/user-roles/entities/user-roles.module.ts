import { Module } from '@nestjs/common';
import { UserRoleController } from './user-roles.controller';
import { UserRoleService } from './user-roles.service';

@Module({
  controllers: [UserRoleController],
  providers: [UserRoleService],
  exports: [UserRoleService],
})
export class UserRoleModule {}

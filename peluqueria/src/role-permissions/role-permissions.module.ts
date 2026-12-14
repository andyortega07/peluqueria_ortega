import { Module } from '@nestjs/common';
import { RolePermissionController } from './role-permissions.controller';
import { RolePermissionService } from './role-permissions.service';

@Module({
  controllers: [RolePermissionController],
  providers: [RolePermissionService],
  exports: [RolePermissionService],
})
export class RolePermissionModule {}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateRolePermissionDto } from '../dto/create-role-permission.dto';
import { UpdateRolePermissionDto } from '../dto/update-role-permission.dto';
import { RolePermissionService } from './role-permissions.service';
import { ParseBigIntPipe } from '../../common/parse-bigint.pipe';

@Controller('role-permissions')
export class RolePermissionController {
  constructor(private readonly rolePermissionService: RolePermissionService) {}

  @Get()
  findAll() {
    return this.rolePermissionService.findAll();
  }

  @Get(':roleId/:permissionId')
  findOne(
    @Param('roleId', ParseBigIntPipe) roleId: string,
    @Param('permissionId', ParseBigIntPipe) permissionId: string,
  ) {
    return this.rolePermissionService.findOne([roleId, permissionId]);
  }

  @Post()
  create(@Body() dto: CreateRolePermissionDto) {
    return this.rolePermissionService.create(dto);
  }

  @Patch(':roleId/:permissionId')
  update(
    @Param('roleId', ParseBigIntPipe) roleId: string,
    @Param('permissionId', ParseBigIntPipe) permissionId: string,
    @Body() dto: UpdateRolePermissionDto,
  ) {
    return this.rolePermissionService.update([roleId, permissionId], dto);
  }

  @Delete(':roleId/:permissionId')
  remove(
    @Param('roleId', ParseBigIntPipe) roleId: string,
    @Param('permissionId', ParseBigIntPipe) permissionId: string,
  ) {
    return this.rolePermissionService.remove([roleId, permissionId]);
  }
}

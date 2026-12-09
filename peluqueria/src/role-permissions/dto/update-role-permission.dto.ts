import { IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class UpdateRolePermissionDto {
  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  roleId?: string;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  permissionId?: string;
}

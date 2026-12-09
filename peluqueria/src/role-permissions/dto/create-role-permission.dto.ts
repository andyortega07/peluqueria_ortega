import { IsString, Matches, MaxLength } from 'class-validator';

export class CreateRolePermissionDto {
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  roleId!: string;

  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  permissionId!: string;
}

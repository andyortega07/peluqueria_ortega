import { IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class CreateUserRoleDto {
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  userId!: string;

  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  roleId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  assignedByUserId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  assignedByEmployeeId?: string | null;
}

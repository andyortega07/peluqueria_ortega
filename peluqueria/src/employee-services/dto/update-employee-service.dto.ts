import { IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class UpdateEmployeeServiceDto {
  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  employeeId?: string;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  serviceId?: string;
}

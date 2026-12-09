import { AuditEntityType } from '../../common/enums/audit-entity-type.enum';
import {
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateAuditLogDto {
  @IsOptional()
  @IsEnum(AuditEntityType)
  entityType?: AuditEntityType;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  entityId?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  action?: string;

  @IsOptional()
  @IsObject()
  oldData?: Record<string, unknown> | null;

  @IsOptional()
  @IsObject()
  newData?: Record<string, unknown> | null;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  actorUserId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  actorEmployeeId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  reason?: string | null;
}

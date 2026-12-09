import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateAuditLogDto } from '../dto/create-audit-log.dto';
import { UpdateAuditLogDto } from '../dto/update-audit-log.dto';
import { AuditLogService } from './audit-logs.service';
import { ParseBigIntPipe } from '../../common/parse-bigint.pipe';

@Controller('audit-logs')
export class AuditLogController {
  constructor(private readonly auditLogService: AuditLogService) {}

  @Get()
  findAll() {
    return this.auditLogService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseBigIntPipe) id: string) {
    return this.auditLogService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateAuditLogDto) {
    return this.auditLogService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseBigIntPipe) id: string,
    @Body() dto: UpdateAuditLogDto,
  ) {
    return this.auditLogService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseBigIntPipe) id: string) {
    return this.auditLogService.remove(id);
  }
}

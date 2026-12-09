import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoleModule } from './roles/entities/roles.module';
import { UserModule } from './users/entities/users.module';
import { EmployeeModule } from './employees/entities/employees.module';
import { PermissionModule } from './permissions/entities/permissions.module';
import { UserRoleModule } from './user-roles/entities/user-roles.module';
import { RolePermissionModule } from './role-permissions/entities/role-permissions.module';
import { ServiceModule } from './services/entities/services.module';
import { EmployeeServiceModule } from './employee-services/entities/employee-services.module';
import { BookingModule } from './bookings/entities/bookings.module';
import { PaymentModule } from './payments/entities/payments.module';
import { ScheduleModule } from './schedules/entities/schedules.module';
import { AuditLogModule } from './audit-logs/entities/audit-logs.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    RoleModule,
    UserModule,
    EmployeeModule,
    PermissionModule,
    UserRoleModule,
    RolePermissionModule,
    ServiceModule,
    EmployeeServiceModule,
    BookingModule,
    PaymentModule,
    ScheduleModule,
    AuditLogModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

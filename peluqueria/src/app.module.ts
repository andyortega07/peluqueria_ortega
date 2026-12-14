import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoleModule } from './roles/roles.module';
import { UserModule } from './users/users.module';
import { EmployeeModule } from './employees/employees.module';
import { PermissionModule } from './permissions/permissions.module';
import { UserRoleModule } from './user-roles/user-roles.module';
import { RolePermissionModule } from './role-permissions/role-permissions.module';
import { ServiceModule } from './services/services.module';
import { EmployeeServiceModule } from './employee-services/employee-services.module';
import { BookingModule } from './bookings/bookings.module';
import { PaymentModule } from './payments/payments.module';
import { ScheduleModule } from './schedules/schedules.module';
import { AuditLogModule } from './audit-logs/audit-logs.module';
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

import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { PatientsModule } from "./patients/patients.module";
import { AppointmentsModule } from "./appointments/appointments.module";
import { ClinicalRecordsModule } from "./clinical-records/clinical-records.module";
import { InventoryModule } from "./inventory/inventory.module";
import { DashboardController } from "./dashboard.controller";
@Module({imports:[ConfigModule.forRoot({isGlobal:true}),ThrottlerModule.forRoot([{ttl:60000,limit:100}]),PrismaModule,AuthModule,PatientsModule,AppointmentsModule,ClinicalRecordsModule,InventoryModule],controllers:[DashboardController]}) export class AppModule{}

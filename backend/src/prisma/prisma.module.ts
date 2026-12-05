import { Global, Module, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
@Global() @Module({providers:[{provide:PrismaClient,useFactory:()=>new PrismaClient({adapter:new PrismaPg({connectionString:process.env.DATABASE_URL!})})}],exports:[PrismaClient]}) export class PrismaModule{}

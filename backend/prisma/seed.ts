import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as bcrypt from "bcrypt";
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });
async function main(){
 const passwordHash=await bcrypt.hash("DentalDemo#2026",12);
 await prisma.user.upsert({where:{email:"admin@dentalcare.local"},update:{},create:{email:"admin@dentalcare.local",fullName:"Administración DentalCare",passwordHash,role:"ADMIN"}});
 await prisma.patient.upsert({where:{documentNumber:"DEMO-1001"},update:{},create:{documentType:"OTRO",documentNumber:"DEMO-1001",firstName:"Laura",lastName:"Martínez",phone:"3000000000",email:"laura.demo@example.test",allergies:"No reportadas"}});
 await prisma.inventoryItem.upsert({where:{sku:"INS-001"},update:{},create:{sku:"INS-001",name:"Guantes de nitrilo",category:"Bioseguridad",unit:"caja",quantity:24,minQuantity:5,unitCost:18000}});
}
main().finally(()=>prisma.$disconnect());

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {

 constructor(
   private prisma: PrismaService
 ){}

  async create(dto: CreateEmployeeDto) {
    return this.prisma.employee.create({
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        role: dto.role,
        department: dto.department,
      },
    });
  }

 findAll() {
   return this.prisma.employee.findMany();
 }

 findOne(id: string) {
   return this.prisma.employee.findUnique({
     where: { id }
   });
 }

 update(id: string, dto: UpdateEmployeeDto) {
   return this.prisma.employee.update({
     where: { id },
     data: dto
   });
 }

 remove(id: string) {
   return this.prisma.employee.delete({
     where: { id }
   });
 }

}
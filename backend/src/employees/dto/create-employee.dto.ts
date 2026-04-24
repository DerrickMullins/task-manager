import { IsEmail, IsString } from 'class-validator';

export class CreateEmployeeDto {

 @IsString()
 firstName: string;

 @IsString()
 lastName: string;

 @IsEmail()
 email: string;

 @IsString()
 role: string;

 @IsString()
 department: string;

}
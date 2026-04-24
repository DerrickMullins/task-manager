import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';


export class UpdateTaskDto {
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  employeeId?: string;
  startDate?: Date;
  dueDate?: Date;

  subtasks?: {
    id?: string;
    title: string;
    completed: boolean;
  }[];
}
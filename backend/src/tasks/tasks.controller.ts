import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  // CREATE TASK
  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasksService.create(dto);
  }

  // GET ALL TASKS (OPTIONAL FILTER BY EMPLOYEE)
  @Get()
  findAll(@Query('employeeId') employeeId?: string) {
    return this.tasksService.findAll(employeeId);
  }

  // GET SINGLE TASK
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  // UPDATE TASK
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.tasksService.update(id, dto);
  }

  // DELETE TASK
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }

  @Delete(':taskId/subtasks/:subtaskId')
  removeSubtask(
    @Param('taskId') taskId: string,
    @Param('subtaskId') subtaskId: string,
  ) {
    return this.tasksService.deleteSubtask(taskId, subtaskId);
  }

  // TOGGLE SUBTASK (FIXED)
  @Patch(':taskId/subtasks/:subtaskId')
  toggleSubtask(
    @Param('taskId') taskId: string,
    @Param('subtaskId') subtaskId: string,
    @Body() body: { completed: boolean },
  ) {
    return this.tasksService.toggleSubtask(
      taskId,
      subtaskId,
      body.completed,
    );
  }
}
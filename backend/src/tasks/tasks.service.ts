import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  // CREATE TASK
  async create(dto: CreateTaskDto) {

    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description ?? null,
        status: dto.status,
        priority: dto.priority,
        employeeId: dto.employeeId,

        startDate: dto.startDate ? new Date(dto.startDate) : null,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,

        subtasks: dto.subtasks?.length
          ? {
              create: dto.subtasks.map((s) => ({
                title: s.title,
                completed: s.completed,
              })),
            }
          : undefined,
      },
      include: {
        subtasks: true,
      },
    });
  }

  // GET ALL TASKS
  async findAll(employeeId?: string) {
    return this.prisma.task.findMany({
      where: employeeId ? { employeeId } : undefined,
      include: { subtasks: true },
    });
  }

  // GET ONE TASK
  async findOne(id: string) {
    return this.prisma.task.findUnique({
      where: { id },
      include: { subtasks: true },
    });
  }

  // UPDATE TASK
  async update(id: string, dto: UpdateTaskDto) {
    const { subtasks, ...taskData } = dto;

    return this.prisma.$transaction(async (tx) => {
      // update task fields
      await tx.task.update({
        where: { id },
        data: {
          ...taskData,
          startDate: taskData.startDate
            ? new Date(taskData.startDate)
            : undefined,
          dueDate: taskData.dueDate
            ? new Date(taskData.dueDate)
            : undefined,
        },
      });

      // subtask sync (create / update / delete)
      if (Array.isArray(subtasks)) {
        const existingSubtasks = await tx.subtask.findMany({
          where: { taskId: id },
        });

        const existingIds = existingSubtasks.map((s) => s.id);
        const incomingIds = subtasks.filter((s) => s.id).map((s) => s.id);

        const toDelete = existingIds.filter(
          (existingId) => !incomingIds.includes(existingId),
        );

        if (toDelete.length > 0) {
          await tx.subtask.deleteMany({
            where: {
              id: { in: toDelete },
            },
          });
        }

        for (const sub of subtasks) {
          if (sub.id) {
            await tx.subtask.update({
              where: { id: sub.id },
              data: {
                title: sub.title,
                completed: sub.completed ?? false,
              },
            });
          } else {
            await tx.subtask.create({
              data: {
                title: sub.title,
                completed: sub.completed ?? false,
                taskId: id,
              },
            });
          }
        }
      }

      // return updated task
      return tx.task.findUnique({
        where: { id },
        include: { subtasks: true },
      });
    });
  }

  // DELETE TASK
  async remove(id: string) {
    return this.prisma.task.delete({
      where: { id },
    });
  }

  // TOGGLE SUBTASK
  async toggleSubtask(
    taskId: string,
    subtaskId: string,
    completed: boolean,
  ) {
    return this.prisma.subtask.update({
      where: { id: subtaskId },
      data: {
        completed,
      },
    });
  }

  // UPDATE TASK STATUS (DRAG & DROP)
  async updateStatus(taskId: string, status: string) {
    return this.prisma.task.update({
      where: { id: taskId },
      data: { status },
    });
  }

  // DELETE SINGLE SUBTASK
  async deleteSubtask(taskId: string, subtaskId: string) {
    return this.prisma.subtask.delete({
      where: { id: subtaskId },
    });
  }
}
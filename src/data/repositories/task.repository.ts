import { injectable } from "tsyringe";
import { Task } from "src/task/entities/task.entities";
import { DbContext } from "../prisma/db-context";
import { TaskDto } from "src/task/dtos/task.dto";
import { Prisma } from "@prisma/client";

export interface ITaskRepository {
  createTask(task: Task): Promise<Task>;
  updateTask(task: Task): Promise<Task>;
}

@injectable()
export class PrismaTaskRepository implements ITaskRepository {
  constructor(private readonly db: DbContext) {}

  async createTask(task: Task): Promise<Task> {
    const created = await this.db.client.task.create({
      data: {
        prjHeadName: task.prjHeadName,
        prjLineName: task.prjLineName,
        tue: task.tue,
        wed: task.wed,
        thur: task.thur,
        fri: task.fri,
        sat: task.sat,
        sun: task.sun,
        mon: task.mon,
        weekTotal: task.weekTotal,
        tsEntryId: task.tsEntryId,
      },
    });

    return new Task({
      id: created.id,
      prjHeadName: created.prjHeadName,
      prjLineName: created.prjLineName,
      tue: created.tue.toNumber(),
      wed: created.wed.toNumber(),
      thur: created.thur.toNumber(),
      fri: created.fri.toNumber(),
      sat: created.sat.toNumber(),
      sun: created.sun.toNumber(),
      mon: created.mon.toNumber(),
      weekTotal: created.weekTotal.toNumber(),
      tsEntryId: created.tsEntryId,
    });
  }
  async updateTask(task: Task): Promise<Task> {
    const updated = await this.db.client.task.update({
      where: { id: task.id },
      data: {
        prjHeadName: task.prjHeadName,
        prjLineName: task.prjLineName,
        tue: task.tue,
        wed: task.wed,
        thur: task.thur,
        fri: task.fri,
        sat: task.sat,
        sun: task.sun,
        mon: task.mon,
        weekTotal: task.weekTotal,
        tsEntryId: task.tsEntryId,
      },
    });

    return new Task({
      id: updated.id,
      prjHeadName: updated.prjHeadName,
      prjLineName: updated.prjLineName,
      tue: updated.tue.toNumber(),
      wed: updated.wed.toNumber(),
      thur: updated.thur.toNumber(),
      fri: updated.fri.toNumber(),
      sat: updated.sat.toNumber(),
      sun: updated.sun.toNumber(),
      mon: updated.mon.toNumber(),
      weekTotal: updated.weekTotal.toNumber(),
      tsEntryId: updated.tsEntryId,
    });
  }
}

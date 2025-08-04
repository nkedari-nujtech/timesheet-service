import { TsEntry } from "src/timesheet/entities/tsEntry.entities";
import { injectable } from "tsyringe";
import { DbContext } from "../prisma/db-context";
import { tsStatus } from "src/timesheet/enums/status.enums";
import { Task } from "src/task/entities/task.entities";

export interface ITsEntryRepository {
  createEntry(entry: TsEntry): Promise<TsEntry>;
  updateEntry(entry: TsEntry): Promise<TsEntry>;

  findEntries(
    page: number,
    pageSize: number,
    orderBy: string,
    order: "asc" | "desc"
  );
  findEntriesByUser(userId: string): Promise<TsEntry[] | null>;
}

@injectable()
export class PrismaTsEntryRepository implements ITsEntryRepository {
  constructor(private readonly db: DbContext) {}

  async createEntry(entry: TsEntry): Promise<TsEntry> {
    const created = await this.db.client.timesheet.create({
      data: {
        endDate: entry.endDate,
        genId: entry.genId,
        startDate: entry.startDate,
        tsTotalHour: entry.tsTotalHour,
        tsWeekDayTotal: entry.tsWeekDayTotal,
        userId: entry.userId,
      },
    });

    const genId = `TS${String(created.numId).padStart(4, "0")}USR${
      created.userId
    }`;

    await this.db.client.timesheet.update({
      where: { genId: genId },
      data: { genId },
    });

    return new TsEntry({
      endDate: created.endDate,
      genId: created.genId,
      id: created.id,
      numId: created.numId,
      startDate: created.startDate,
      status: created.status as tsStatus,
      tsTotalHour: created.tsTotalHour.toNumber(),
      tsWeekDayTotal: created.tsWeekDayTotal.toNumber(),
      userId: created.userId,
    });
  }
  findEntries(
    page: number,
    pageSize: number,
    orderBy: string,
    order: "asc" | "desc"
  ) {}

  async findEntriesByUser(userId: string): Promise<TsEntry[] | null> {
    const entries = await this.db.client.timesheet.findMany({
      where: { userId },
      include: { tasks: true },
    });

    if (!entries.length) return null;

    return entries.map(
      (entry) =>
        new TsEntry({
          id: entry.id,
          genId: entry.genId,
          numId: entry.numId,
          startDate: entry.startDate,
          endDate: entry.endDate,
          status: entry.status as tsStatus,
          userId: entry.userId,
          tsTotalHour: entry.tsTotalHour.toNumber(),
          tsWeekDayTotal: entry.tsWeekDayTotal.toNumber(),
          tasks: entry.tasks.map(
            (task) =>
              new Task({
                id: task.id,
                prjHeadName: task.prjHeadName,
                prjLineName: task.prjLineName,
                mon: task.mon.toNumber(),
                tue: task.tue.toNumber(),
                wed: task.wed.toNumber(),
                thur: task.thur.toNumber(),
                fri: task.fri.toNumber(),
                sat: task.sat.toNumber(),
                sun: task.sun.toNumber(),
                weekTotal: task.weekTotal.toNumber(),
                tsEntryId: task.tsEntryId,
              })
          ),
        })
    );
  }

  async updateEntry(entry: TsEntry): Promise<TsEntry> {
    const updated = await this.db.client.timesheet.update({
      where: { id: entry.id },
      data: {
        startDate: entry.startDate,
        endDate: entry.endDate,
        tsTotalHour: entry.tsTotalHour,
        tsWeekDayTotal: entry.tsWeekDayTotal,
        status: entry.status,
      },
    });

    return new TsEntry({
      id: updated.id,
      genId: updated.genId,
      numId: updated.numId,
      startDate: updated.startDate,
      endDate: updated.endDate,
      status: updated.status as tsStatus,
      userId: updated.userId,
      tsTotalHour: updated.tsTotalHour.toNumber(),
      tsWeekDayTotal: updated.tsWeekDayTotal.toNumber(),
    });
  }
}

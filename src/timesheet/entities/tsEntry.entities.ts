import { Task } from "../../task/entities/task.entities";
import { tsStatus } from "../enums/status.enums";

export class TsEntry {
  constructor(
    private props: {
      genId: string;
      id: string;
      numId: number;
      startDate: Date;
      endDate: Date;
      status: tsStatus;
      userId: string;
      tasks?: Task[];
      tsTotalHour: number;
      tsWeekDayTotal: number;
    }
  ) {}
  get genId(): string {
    return this.props.genId;
  }

  get id(): string {
    return this.props.id;
  }

  get numId(): number {
    return this.props.numId;
  }

  get startDate(): Date {
    return this.props.startDate;
  }

  get endDate(): Date {
    return this.props.endDate;
  }

  get status(): tsStatus {
    return this.props.status;
  }

  get userId(): string {
    return this.props.userId;
  }

  get tasks(): Task[] | undefined {
    return this.props.tasks;
  }

  get tsTotalHour(): number {
    return this.props.tsTotalHour;
  }

  get tsWeekDayTotal(): number {
    return this.props.tsWeekDayTotal;
  }
}

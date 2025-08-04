import { Task } from "src/task/entities/task.entities";
import { tsStatus } from "../enums/status.enums";

export class TsEntryDto {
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

  constructor(request: Partial<TsEntryDto> = {}) {
    Object.assign(this, request);
  }
}

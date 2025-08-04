export class TaskDto {
  id: string;
  prjHeadName: string;
  prjLineName: string;
  tue: number;
  wed: number;
  thur: number;
  fri: number;
  sat: number;
  sun: number;
  mon: number;
  weekTotal: number;
  tsEntryId: string;

  constructor(request: Partial<TaskDto> = {}) {
    Object.assign(this, request);
  }
}

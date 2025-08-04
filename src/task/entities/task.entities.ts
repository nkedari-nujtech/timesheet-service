export class Task {
  constructor(
    private props: {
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
    }
  ) {}
  get id(): string {
    return this.props.id;
  }

  get prjHeadName(): string {
    return this.props.prjHeadName;
  }

  get prjLineName(): string {
    return this.props.prjLineName;
  }

  get tue(): number {
    return this.props.tue;
  }

  get wed(): number {
    return this.props.wed;
  }

  get thur(): number {
    return this.props.thur;
  }

  get fri(): number {
    return this.props.fri;
  }

  get sat(): number {
    return this.props.sat;
  }

  get sun(): number {
    return this.props.sun;
  }

  get mon(): number {
    return this.props.mon;
  }

  get weekTotal(): number {
    return this.props.weekTotal;
  }

  get tsEntryId(): string {
    return this.props.tsEntryId;
  }
}

export type Status = 'Submitted' | 'In Review' | 'Resolved';
export const STATUSES: readonly Status[] = ['Submitted', 'In Review', 'Resolved'];

export type ServiceRequest = {
  id: number;
  title: string;
  category: string;
  priority: number;
  status: Status;
  hoursOpen: number;
};

export type InvalidEntry = { index: number; field: string; message: string };
export type ReportLine = { request: ServiceRequest; slaHours: number; overdueHours: number };
//For Homework10 - with type
//export type Report = Record<Status, ReportLine[]>;

//For Homework12 - with interface
export interface Report {
  Submitted: ReportLine[];
  'In Review': ReportLine[];
  Resolved: ReportLine[];
}

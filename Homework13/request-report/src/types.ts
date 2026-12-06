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


export type Citizen = {
  id: number;
  name: string;
  email: string;
  role: 'Citizen';
};

export type Role = 'Citizen' | 'Clerk' | 'Supervisor';

export type User = {
    id: number;
    email: string;
    role: Role;
};
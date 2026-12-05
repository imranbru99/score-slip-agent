export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  title: string;
  roomLabel: string;
  learnerName: string;
  notifyOnFile: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type SlipRow = {
  id: string;
  learnerName: string;
  subject: string;
  correctCount: number;
  totalCount: number;
  percent: number;
  filedLine: string;
  filed: boolean;
  dayKey: string;
  period: string;
  note: string;
  enteredBy?: { name: string; email: string } | null;
};

export type Brand = {
  companyName: string;
  supportEmail: string;
  deskName: string;
  roomName: string;
  scoreEnabled: boolean;
};

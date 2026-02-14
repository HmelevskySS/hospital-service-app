import { JobTitle } from './enums';

export type MedicineInput = {
  name: string;
  description: string;
};

export type TaskInput = {
  title: string;
  description: string;
};

export type EmployeeInput = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  hireDate: string;
  salary: number;
  commissionPct: number;
  departmentId: string;
  managerId: string;
};

export type JobInput = {
  title: JobTitle;
  minSalary: number;
  maxSalary: number;
  employeeId: string;
  taskTitles: string[];
};

export const buildMedicineInput = (runId: string): MedicineInput => ({
  name: `pw-medicine-${runId}`,
  description: `medicine description ${runId}`,
});

export const buildTaskInput = (runId: string): TaskInput => ({
  title: `pw-task-${runId}`,
  description: `task description ${runId}`,
});

export const buildEmployeeInput = (runId: string): EmployeeInput => ({
  firstName: `PW_${runId}`,
  lastName: 'Tester',
  email: `pw_${runId}@mail.com`,
  phoneNumber: '123456789',
  hireDate: '2026-02-14T10:30',
  salary: 4000,
  commissionPct: 10,
  departmentId: '1',
  managerId: '1',
});

export const buildJobInput = (
  runId: string,
  employeeId: string,
  taskTitles: string[],
): JobInput => {
  const numericSeed = Number(runId.replace(/\D/g, '').slice(-5) || '90000');

  return {
    title: JobTitle.DOCTOR,
    minSalary: numericSeed,
    maxSalary: numericSeed + 2000,
    employeeId,
    taskTitles,
  };
};

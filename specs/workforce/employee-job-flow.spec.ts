import { buildEmployeeInput, buildJobInput } from '../../data/testData';
import { test, expect } from '../../fixtures/app.fixture';
import { buildRunId } from '../../utils/runId';

test.describe('Employee and job flows', () => {
  test('Manager can create an employee profile', async ({ employeePage }) => {
    const employee = buildEmployeeInput(buildRunId('create-employee'));

    try {
      await test.step('Manager creates an employee with department and manager', async () => {
        await employeePage.createEmployee(employee);
      });

      await test.step('Created employee is visible in the employees list', async () => {
        await expect.poll(async () => employeePage.isEmployeePresent(employee.email)).toBe(true);
        const rowText = await employeePage.readEmployeeRowText(employee.email);
        expect(rowText).toContain(employee.firstName);
        expect(rowText).toContain(employee.departmentId);
      });
    } finally {
      await employeePage.deleteEmployeeIfPresent(employee.email);
    }
  });

  test('Job form exposes available employee and task relations', async ({ jobPage }) => {
    const { employeeIds, taskTitles } = await jobPage.readRelationOptionsFromCreateForm();

    expect(employeeIds.length).toBeGreaterThan(0);
    expect(taskTitles.length).toBeGreaterThan(0);
  });

  test('Manager can create a job linked to employee and task', async ({ jobPage }) => {
    const runId = buildRunId('create-job');
    const { employeeIds, taskTitles } = await jobPage.readRelationOptionsFromCreateForm();

    const job = buildJobInput(runId, employeeIds[0], [taskTitles[0]]);
    const rowToken = `${job.minSalary} ${job.maxSalary}`;

    try {
      await test.step('Manager creates a job with employee and task linkage', async () => {
        await jobPage.createJob(job);
      });

      await test.step('Created job is visible in jobs list', async () => {
        await expect.poll(async () => jobPage.isJobPresentByToken(rowToken)).toBe(true);
        const rowText = await jobPage.readJobRowTextByToken(rowToken);
        expect(rowText).toContain(job.title);
      });
    } finally {
      await jobPage.deleteJobIfPresentByToken(rowToken);
    }
  });
});

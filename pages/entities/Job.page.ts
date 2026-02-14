import { Locator, Page } from '@playwright/test';

import type { JobInput } from '../../data/testData';
import { EntityListPage } from './EntityList.page';

export class JobPage extends EntityListPage {
  readonly jobTitleSelect: Locator;
  readonly minSalaryInput: Locator;
  readonly maxSalaryInput: Locator;
  readonly employeeSelect: Locator;
  readonly taskSelect: Locator;

  constructor(page: Page) {
    super(page, '/job');
    this.jobTitleSelect = page.locator('#field_jobTitle');
    this.minSalaryInput = page.locator('#field_minSalary');
    this.maxSalaryInput = page.locator('#field_maxSalary');
    this.employeeSelect = page.locator('#field_employee');
    this.taskSelect = page.locator('#field_tasks');
  }

  async createJob(data: JobInput): Promise<void> {
    await this.startCreatingEntity();

    await this.jobTitleSelect.selectOption(data.title);
    await this.minSalaryInput.fill(String(data.minSalary));
    await this.maxSalaryInput.fill(String(data.maxSalary));
    await this.employeeSelect.selectOption({ label: data.employeeId });
    await this.taskSelect.selectOption(data.taskTitles.map((title) => ({ label: title })));

    await this.saveEntityForm();
  }

  async deleteJobById(jobId: string): Promise<void> {
    await this.deleteEntityById(jobId);
  }

  async deleteJobIfPresentByToken(token: string): Promise<boolean> {
    if (!(await this.table.rowExistsByContent(token))) {
      return false;
    }

    await this.deleteEntityByRowContent(token);
    return true;
  }

  async isJobPresentByToken(token: string): Promise<boolean> {
    return this.table.rowExistsByContent(token);
  }

  async readJobRowTextByToken(token: string): Promise<string> {
    return this.table.readRowTextByContent(token);
  }

  private async readNonEmptyOptions(selectId: string): Promise<string[]> {
    await this.page.waitForFunction((id) => {
      const selectElement = document.querySelector<HTMLSelectElement>(`#${id}`);
      if (!selectElement) {
        return false;
      }

      const optionTexts = Array.from(selectElement.options)
        .map((option) => option.textContent?.trim() || '')
        .filter(Boolean);

      return optionTexts.length > 0;
    }, selectId);

    const select = this.page.locator(`#${selectId}`);
    return select
      .locator('option')
      .allInnerTexts()
      .then((labels) => labels.map((label) => label.trim()).filter(Boolean));
  }

  async readRelationOptionsFromCreateForm(): Promise<{
    employeeIds: string[];
    taskTitles: string[];
  }> {
    await this.startCreatingEntity();
    const employeeIds = await this.readNonEmptyOptions('field_employee');
    const taskTitles = await this.readNonEmptyOptions('field_tasks');
    await this.cancelEntityForm();

    return { employeeIds, taskTitles };
  }
}

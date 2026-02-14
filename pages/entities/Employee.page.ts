import { Locator, Page } from '@playwright/test';

import type { EmployeeInput } from '../../data/testData';
import { EntityListPage } from './EntityList.page';

export class EmployeePage extends EntityListPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly hireDateInput: Locator;
  readonly salaryInput: Locator;
  readonly commissionPctInput: Locator;
  readonly departmentSelect: Locator;
  readonly managerSelect: Locator;

  constructor(page: Page) {
    super(page, '/employee');
    this.firstNameInput = page.locator('#field_firstName');
    this.lastNameInput = page.locator('#field_lastName');
    this.emailInput = page.locator('#field_email');
    this.phoneNumberInput = page.locator('#field_phoneNumber');
    this.hireDateInput = page.locator('#field_hireDate');
    this.salaryInput = page.locator('#field_salary');
    this.commissionPctInput = page.locator('#field_commissionPct');
    this.departmentSelect = page.locator('#field_department');
    this.managerSelect = page.locator('#field_manager');
  }

  async createEmployee(data: EmployeeInput): Promise<void> {
    await this.startCreatingEntity();

    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.phoneNumberInput.fill(data.phoneNumber);
    await this.hireDateInput.fill(data.hireDate);
    await this.salaryInput.fill(String(data.salary));
    await this.commissionPctInput.fill(String(data.commissionPct));
    await this.departmentSelect.selectOption({ label: data.departmentId });
    await this.managerSelect.selectOption({ label: data.managerId });

    await this.saveEntityForm();
  }

  async deleteEmployeeByEmail(email: string): Promise<void> {
    await this.deleteEntityByRowContent(email);
  }

  async deleteEmployeeIfPresent(email: string): Promise<boolean> {
    if (!(await this.table.rowExistsByContent(email))) {
      return false;
    }

    await this.deleteEmployeeByEmail(email);
    return true;
  }

  async isEmployeePresent(email: string): Promise<boolean> {
    return this.table.rowExistsByContent(email);
  }

  async readEmployeeRowText(email: string): Promise<string> {
    return this.table.readRowTextByContent(email);
  }

  async readEmployeeIdByEmail(email: string): Promise<string> {
    return this.table.readIdByContent(email);
  }

  async readEmployeeOptionIdsFromCreateForm(): Promise<string[]> {
    await this.startCreatingEntity();
    const options = await this.managerSelect
      .locator('option')
      .allInnerTexts()
      .then((labels) => labels.map((label) => label.trim()).filter(Boolean));
    await this.cancelEntityForm();

    return options;
  }
}

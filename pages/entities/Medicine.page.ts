import { Locator, Page } from '@playwright/test';

import type { MedicineInput } from '../../data/testData';
import { EntityListPage } from './EntityList.page';

export class MedicinePage extends EntityListPage {
  readonly medicineNameInput: Locator;
  readonly medicineDescriptionInput: Locator;

  constructor(page: Page) {
    super(page, '/medicine');
    this.medicineNameInput = page.locator('#field_medicineName');
    this.medicineDescriptionInput = page.locator('#field_medicineDescription');
  }

  async createMedicine(data: MedicineInput): Promise<void> {
    await this.startCreatingEntity();
    await this.medicineNameInput.fill(data.name);
    await this.medicineDescriptionInput.fill(data.description);
    await this.saveEntityForm();
  }

  async updateMedicineDescriptionByName(name: string, newDescription: string): Promise<void> {
    await this.table.clickEditByContent(name);
    await this.medicineDescriptionInput.fill(newDescription);
    await this.saveEntityForm();
  }

  async deleteMedicineByName(name: string): Promise<void> {
    await this.deleteEntityByRowContent(name);
  }

  async deleteMedicineIfPresent(name: string): Promise<boolean> {
    if (!(await this.table.rowExistsByContent(name))) {
      return false;
    }

    await this.deleteMedicineByName(name);
    return true;
  }

  async isMedicinePresent(name: string): Promise<boolean> {
    return this.table.rowExistsByContent(name);
  }

  async readMedicineRowText(name: string): Promise<string> {
    return this.table.readRowTextByContent(name);
  }

  async readTableHeaders(): Promise<string[]> {
    return this.table.readHeaders();
  }
}

import { Locator, Page } from '@playwright/test';

import type { TaskInput } from '../../data/testData';
import { EntityListPage } from './EntityList.page';

export class TaskPage extends EntityListPage {
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;

  constructor(page: Page) {
    super(page, '/task');
    this.titleInput = page.locator('#field_title');
    this.descriptionInput = page.locator('#field_description');
  }

  async createTask(data: TaskInput): Promise<void> {
    await this.startCreatingEntity();
    await this.titleInput.fill(data.title);
    await this.descriptionInput.fill(data.description);
    await this.saveEntityForm();
  }

  async updateTaskDescriptionByTitle(title: string, newDescription: string): Promise<void> {
    await this.table.clickEditByContent(title);
    await this.descriptionInput.fill(newDescription);
    await this.saveEntityForm();
  }

  async deleteTaskByTitle(title: string): Promise<void> {
    await this.deleteEntityByRowContent(title);
  }

  async deleteTaskIfPresent(title: string): Promise<boolean> {
    if (!(await this.table.rowExistsByContent(title))) {
      return false;
    }

    await this.deleteTaskByTitle(title);
    return true;
  }

  async isTaskPresent(title: string): Promise<boolean> {
    return this.table.rowExistsByContent(title);
  }

  async readTaskRowText(title: string): Promise<string> {
    return this.table.readRowTextByContent(title);
  }

  async readTableHeaders(): Promise<string[]> {
    return this.table.readHeaders();
  }
}

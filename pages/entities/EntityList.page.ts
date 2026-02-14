import { Locator, Page } from '@playwright/test';

import { BasePage } from '../base/BasePage.page';
import { DeleteDialogComponent } from '../components/DeleteDialog.component';
import { EntityTableComponent } from '../components/EntityTable.component';

export abstract class EntityListPage extends BasePage {
  readonly createEntityButton: Locator;
  readonly saveEntityButton: Locator;
  readonly cancelEntityButton: Locator;
  readonly table: EntityTableComponent;
  readonly deleteDialog: DeleteDialogComponent;

  private readonly listPath: string;

  constructor(page: Page, listPath: string) {
    super(page);
    this.listPath = listPath;
    this.createEntityButton = page.locator('#jh-create-entity');
    this.saveEntityButton = page.locator('#save-entity');
    this.cancelEntityButton = page.getByRole('button', { name: 'Cancel' });
    this.table = new EntityTableComponent(page);
    this.deleteDialog = new DeleteDialogComponent(page);
  }

  async openList(): Promise<void> {
    await this.openPath(this.listPath);
  }

  async startCreatingEntity(): Promise<void> {
    await this.createEntityButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async saveEntityForm(): Promise<void> {
    await this.saveEntityButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async cancelEntityForm(): Promise<void> {
    await this.cancelEntityButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async deleteEntityByRowContent(content: string): Promise<void> {
    await this.table.clickDeleteByContent(content);
    await this.deleteDialog.confirmDeletion();
    await this.page.waitForLoadState('networkidle');
  }

  async deleteEntityById(entityId: string): Promise<void> {
    await this.table.clickDeleteById(entityId);
    await this.deleteDialog.confirmDeletion();
    await this.page.waitForLoadState('networkidle');
  }
}

import { Locator, Page } from '@playwright/test';

export class DeleteDialogComponent {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.locator('.modal-dialog');
  }

  async confirmDeletion(): Promise<void> {
    await this.root.getByRole('button', { name: 'Delete' }).click();
  }

  async cancelDeletion(): Promise<void> {
    await this.root.getByRole('button', { name: 'Cancel' }).click();
  }

  async isVisible(): Promise<boolean> {
    return this.root.isVisible().catch(() => false);
  }
}

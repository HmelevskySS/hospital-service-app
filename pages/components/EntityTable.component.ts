import { Locator, Page } from '@playwright/test';

export class EntityTableComponent {
  private readonly page: Page;
  readonly root: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.locator('table');
  }

  private rowByContent(content: string): Locator {
    return this.root.locator('tbody tr', { hasText: content }).first();
  }

  private rowById(id: string): Locator {
    return this.root
      .locator('tbody tr', { has: this.page.getByRole('link', { name: id, exact: true }) })
      .first();
  }

  async readHeaders(): Promise<string[]> {
    const headers = await this.root.locator('thead th').allInnerTexts();
    return headers.map((header) => header.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }

  async readRowCount(): Promise<number> {
    return this.root.locator('tbody tr').count();
  }

  async rowExistsByContent(content: string): Promise<boolean> {
    return (await this.rowByContent(content).count()) > 0;
  }

  async readRowTextByContent(content: string): Promise<string> {
    return (await this.rowByContent(content).innerText()).replace(/\s+/g, ' ').trim();
  }

  async readIdByContent(content: string): Promise<string> {
    return (await this.rowByContent(content).locator('td a').first().innerText()).trim();
  }

  async clickEditByContent(content: string): Promise<void> {
    await this.rowByContent(content).getByRole('button', { name: 'Edit' }).click();
  }

  async clickDeleteByContent(content: string): Promise<void> {
    await this.rowByContent(content).getByRole('button', { name: 'Delete' }).click();
  }

  async clickDeleteById(id: string): Promise<void> {
    await this.rowById(id).getByRole('button', { name: 'Delete' }).click();
  }
}

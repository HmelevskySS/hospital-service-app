import { Locator, Page } from '@playwright/test';

import type { userCredentials } from '../../data/authData';

type Credentials = (typeof userCredentials)[keyof typeof userCredentials];

export class TopNavComponent {
  private readonly page: Page;
  readonly entitiesMenu: Locator;
  readonly administrationMenu: Locator;
  readonly accountMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.entitiesMenu = page.locator('#entity-menu');
    this.administrationMenu = page.locator('#admin-menu');
    this.accountMenu = page.locator('#account-menu');
  }

  async signIn(credentials: Credentials): Promise<void> {
    await this.accountMenu.click();
    await this.page.locator('#login').click();
    const loginDialog = this.page.locator('.modal-dialog');
    await loginDialog.waitFor({ state: 'visible' });

    const usernameInput = loginDialog.getByLabel('Username');
    const passwordInput = loginDialog.getByLabel('Password');
    const submitButton = loginDialog.locator('form button[type="submit"]');

    await usernameInput.click();
    await usernameInput.fill('');
    await usernameInput.type(credentials.username);
    await passwordInput.click();
    await passwordInput.fill('');
    await passwordInput.type(credentials.password);

    await Promise.all([
      this.page.waitForResponse(
        (response) =>
          response.request().method() === 'POST' && response.url().includes('/api/authenticate'),
      ),
      submitButton.click(),
    ]);

    const failedSignInAlert = loginDialog.locator('div.alert.alert-danger');
    if (await failedSignInAlert.isVisible().catch(() => false)) {
      const failureReason = await failedSignInAlert.innerText();
      throw new Error(`Failed to sign in: ${failureReason.replace(/\\s+/g, ' ').trim()}`);
    }

    await this.entitiesMenu.waitFor({ state: 'visible' });
    await this.page.waitForLoadState('networkidle');
  }

  async signOut(): Promise<void> {
    await this.accountMenu.click();
    await this.page.locator('#logout').click();
    await this.page.waitForLoadState('networkidle');
  }

  async isEntitiesVisible(): Promise<boolean> {
    return this.entitiesMenu.isVisible().catch(() => false);
  }

  async isAdministrationVisible(): Promise<boolean> {
    return this.administrationMenu.isVisible().catch(() => false);
  }

  async readTopMenuItems(): Promise<string[]> {
    const items = await this.page.locator('nav .navbar-nav > li > a').allInnerTexts();
    return items.map((item) => item.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }
}

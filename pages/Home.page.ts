import { Locator, Page } from '@playwright/test';

import type { userCredentials } from '../data/authData';
import { BasePage } from './base/BasePage.page';

type Credentials = (typeof userCredentials)[keyof typeof userCredentials];

export class HomePage extends BasePage {
  readonly welcomeHeading: Locator;
  readonly loggedInBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeHeading = page.getByRole('heading', { level: 1 });
    this.loggedInBanner = page.locator('div.alert-success', {
      hasText: 'You are logged in as user',
    });
  }

  async open(): Promise<void> {
    await this.openHome();
  }

  async signInAs(credentials: Credentials): Promise<void> {
    await this.topNav.signIn(credentials);
  }

  async signOut(): Promise<void> {
    await this.topNav.signOut();
  }

  async isLoggedInBannerVisible(): Promise<boolean> {
    return this.loggedInBanner.isVisible().catch(() => false);
  }

  async isAdministrationMenuVisible(): Promise<boolean> {
    return this.topNav.isAdministrationVisible();
  }

  async isEntitiesMenuVisible(): Promise<boolean> {
    return this.topNav.isEntitiesVisible();
  }

  async readTopMenuItems(): Promise<string[]> {
    return this.topNav.readTopMenuItems();
  }
}

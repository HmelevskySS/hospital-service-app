import { Locator, Page } from '@playwright/test';

import { parseCreatedEntityId } from '../../utils/alertParsers';
import { TopNavComponent } from '../components/TopNav.component';

export abstract class BasePage {
  protected readonly page: Page;
  readonly topNav: TopNavComponent;
  readonly successAlert: Locator;
  readonly dangerAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topNav = new TopNavComponent(page);
    this.successAlert = page.locator('.alert.alert-success');
    this.dangerAlert = page.locator('.alert.alert-danger');
  }

  protected async openPath(path: string): Promise<void> {
    await this.page.goto(path);
    await this.page.waitForLoadState('networkidle');
  }

  async openHome(): Promise<void> {
    await this.openPath('/');
  }

  async readSuccessAlertTexts(): Promise<string[]> {
    const alerts = await this.successAlert.allInnerTexts();
    return alerts.map((item) => item.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }

  async readDangerAlertTexts(): Promise<string[]> {
    const alerts = await this.dangerAlert.allInnerTexts();
    return alerts.map((item) => item.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }

  async readLatestCreatedEntityId(): Promise<string | null> {
    const alerts = await this.readSuccessAlertTexts();
    for (const alert of alerts) {
      const parsedId = parseCreatedEntityId(alert);
      if (parsedId) {
        return parsedId;
      }
    }

    return null;
  }
}

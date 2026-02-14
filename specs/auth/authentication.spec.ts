import { test, expect } from '../../fixtures/app.fixture';

test.describe('Authentication and role access', () => {
  test('Administrator can sign in and access administration', async ({ adminHomePage }) => {
    await test.step('Administrator sees privileged navigation entries', async () => {
      expect(await adminHomePage.isEntitiesMenuVisible()).toBe(true);
      expect(await adminHomePage.isAdministrationMenuVisible()).toBe(true);
    });
  });

  test('Standard user can sign in but has no administration menu', async ({ userHomePage }) => {
    await test.step('Standard user navigation is limited to non-admin features', async () => {
      expect(await userHomePage.isEntitiesMenuVisible()).toBe(true);
      expect(await userHomePage.isAdministrationMenuVisible()).toBe(false);
    });
  });
});

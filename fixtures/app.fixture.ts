import { test as base, expect } from '@playwright/test';

import { userCredentials } from '../data/authData';
import { HomePage } from '../pages/Home.page';
import { EmployeePage } from '../pages/entities/Employee.page';
import { JobPage } from '../pages/entities/Job.page';
import { MedicinePage } from '../pages/entities/Medicine.page';
import { TaskPage } from '../pages/entities/Task.page';

type AppFixtures = {
  homePage: HomePage;
  adminHomePage: HomePage;
  userHomePage: HomePage;
  medicinePage: MedicinePage;
  taskPage: TaskPage;
  employeePage: EmployeePage;
  jobPage: JobPage;
};

export const test = base.extend<AppFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await use(homePage);
  },

  adminHomePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.signInAs(userCredentials.admin);
    await use(homePage);
  },

  userHomePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.signInAs(userCredentials.standardUser);
    await use(homePage);
  },

  medicinePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.signInAs(userCredentials.admin);

    const medicinePage = new MedicinePage(page);
    await medicinePage.openList();
    await use(medicinePage);
  },

  taskPage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.signInAs(userCredentials.admin);

    const taskPage = new TaskPage(page);
    await taskPage.openList();
    await use(taskPage);
  },

  employeePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.signInAs(userCredentials.admin);

    const employeePage = new EmployeePage(page);
    await employeePage.openList();
    await use(employeePage);
  },

  jobPage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.signInAs(userCredentials.admin);

    const jobPage = new JobPage(page);
    await jobPage.openList();
    await use(jobPage);
  },
});

export { expect };

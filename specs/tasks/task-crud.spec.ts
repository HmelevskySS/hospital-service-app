import { buildTaskInput } from '../../data/testData';
import { test, expect } from '../../fixtures/app.fixture';
import { buildRunId } from '../../utils/runId';

test.describe('Task management', () => {
  test('Task table exposes core task columns', async ({ taskPage }) => {
    const headers = await taskPage.readTableHeaders();

    expect(headers).toEqual(expect.arrayContaining(['ID', 'Title', 'Description']));
    expect(await taskPage.table.readRowCount()).toBeGreaterThan(0);
  });

  test('Manager can create a task', async ({ taskPage }) => {
    const task = buildTaskInput(buildRunId('create-task'));

    try {
      await test.step('Manager creates a task definition', async () => {
        await taskPage.createTask(task);
      });

      await test.step('Created task is visible in the list', async () => {
        await expect.poll(async () => taskPage.isTaskPresent(task.title)).toBe(true);
        const rowText = await taskPage.readTaskRowText(task.title);
        expect(rowText).toContain(task.description);
      });
    } finally {
      await taskPage.deleteTaskIfPresent(task.title);
    }
  });

  test('Manager can update task description', async ({ taskPage }) => {
    const task = buildTaskInput(buildRunId('edit-task'));
    const updatedDescription = `${task.description} updated`;

    try {
      await taskPage.createTask(task);

      await test.step('Manager edits task description', async () => {
        await taskPage.updateTaskDescriptionByTitle(task.title, updatedDescription);
      });

      await test.step('Task list shows updated description', async () => {
        await expect
          .poll(async () => taskPage.readTaskRowText(task.title))
          .toContain(updatedDescription);
      });
    } finally {
      await taskPage.deleteTaskIfPresent(task.title);
    }
  });

  test('Manager can delete a task', async ({ taskPage }) => {
    const task = buildTaskInput(buildRunId('delete-task'));

    await taskPage.createTask(task);

    await test.step('Manager removes task from the list', async () => {
      await taskPage.deleteTaskByTitle(task.title);
      await taskPage.openList();
    });

    await test.step('Deleted task is no longer listed', async () => {
      await expect.poll(async () => taskPage.isTaskPresent(task.title)).toBe(false);
    });
  });
});

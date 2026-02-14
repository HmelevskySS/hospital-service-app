import { buildMedicineInput } from '../../data/testData';
import { test, expect } from '../../fixtures/app.fixture';
import { buildRunId } from '../../utils/runId';

test.describe('Medicines management', () => {
  test('Medicine table exposes core data columns', async ({ medicinePage }) => {
    const headers = await medicinePage.readTableHeaders();

    expect(headers).toEqual(
      expect.arrayContaining(['ID', 'Medicine Name', 'Medicine Description']),
    );
    expect(await medicinePage.table.readRowCount()).toBeGreaterThan(0);
  });

  test('Manager can create a medicine', async ({ medicinePage }) => {
    const medicine = buildMedicineInput(buildRunId('create-medicine'));

    try {
      await test.step('Manager creates a medicine record', async () => {
        await medicinePage.createMedicine(medicine);
      });

      await test.step('Created medicine is visible in the list', async () => {
        await expect.poll(async () => medicinePage.isMedicinePresent(medicine.name)).toBe(true);
        const rowText = await medicinePage.readMedicineRowText(medicine.name);
        expect(rowText).toContain(medicine.description);
      });
    } finally {
      await medicinePage.deleteMedicineIfPresent(medicine.name);
    }
  });

  test('Manager can edit medicine description', async ({ medicinePage }) => {
    const medicine = buildMedicineInput(buildRunId('edit-medicine'));
    const updatedDescription = `${medicine.description} updated`;

    try {
      await medicinePage.createMedicine(medicine);

      await test.step('Manager updates medicine description', async () => {
        await medicinePage.updateMedicineDescriptionByName(medicine.name, updatedDescription);
      });

      await test.step('List reflects the updated medicine description', async () => {
        await expect
          .poll(async () => medicinePage.readMedicineRowText(medicine.name))
          .toContain(updatedDescription);
      });
    } finally {
      await medicinePage.deleteMedicineIfPresent(medicine.name);
    }
  });

  test('Manager can delete a medicine', async ({ medicinePage }) => {
    const medicine = buildMedicineInput(buildRunId('delete-medicine'));

    await medicinePage.createMedicine(medicine);

    await test.step('Manager deletes medicine from list', async () => {
      await medicinePage.deleteMedicineByName(medicine.name);
      await medicinePage.openList();
    });

    await test.step('Deleted medicine is no longer present', async () => {
      await expect.poll(async () => medicinePage.isMedicinePresent(medicine.name)).toBe(false);
    });
  });
});

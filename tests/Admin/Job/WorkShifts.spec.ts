import { test, expect } from '../../../fixtures';

test.describe('Work Shifts Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ workShiftsPage }) => {
        await workShiftsPage.navigate();
    })

    test('Add a Work Shift', async ({ workShiftsPage, userPage }) => {
        const workShiftName = `Shift-${Date.now()}`;
        const shift = await workShiftsPage.generateWorkShift();
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickAddButton();
        await workShiftsPage.page.waitForLoadState('networkidle');
        await workShiftsPage.enterShiftNameField(workShiftName);
        await workShiftsPage.enterFromTime(shift.startTime);
        await workShiftsPage.enterToTime(shift.endTime);
        await workShiftsPage.EnterEmployeeName("a");
        expect(await workShiftsPage.DurationPerDayValue()).toBe(shift.durationHours.toFixed(2));
        await workShiftsPage.clickSaveButton();
        await workShiftsPage.page.waitForLoadState('networkidle');

        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeGreaterThan(recordsCountBefore);

        // Assert the created row
        const row = await workShiftsPage.getWorkShiftRow(workShiftName);
        await expect(row).toBeVisible();
        await expect(row).toContainText(workShiftName);
        await expect(row).toContainText(shift.startTime);
        await expect(row).toContainText(shift.endTime);
        await expect(row).toContainText(shift.durationHours.toFixed(2));

    });

    test('Edit Work Shift', async ({ workShiftsPage, userPage }) => {
        const workShiftName = `Shift-${Date.now()}`;
        const shift = await workShiftsPage.generateWorkShift();
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickFirstEditButton();
        await workShiftsPage.page.waitForLoadState('networkidle');
        await workShiftsPage.enterShiftNameField(workShiftName);
        await workShiftsPage.enterFromTime(shift.startTime);
        await workShiftsPage.enterToTime(shift.endTime);
        await workShiftsPage.EnterEmployeeName("a");
        expect(await workShiftsPage.DurationPerDayValue()).toBe(shift.durationHours.toFixed(2));
        await workShiftsPage.clickSaveButton();
        await workShiftsPage.page.waitForLoadState('networkidle');

        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBe(recordsCountBefore);

        // Assert the edited row
        const row = await workShiftsPage.getWorkShiftRow(workShiftName);
        await expect(row).toBeVisible();
        await expect(row).toContainText(workShiftName);
        await expect(row).toContainText(shift.startTime);
        await expect(row).toContainText(shift.endTime);
        await expect(row).toContainText(shift.durationHours.toFixed(2));


    })

    test('Delete a Work Shift', async ({ userPage }) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    })

}); //End 'Work Shifts Group'Test Describe
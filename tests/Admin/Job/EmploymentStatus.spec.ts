import { test, expect } from '../../../fixtures';

test.describe('Employment Status Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ employmentStatusPage }) => {
        await employmentStatusPage.navigate();
    })

    test('Add Employment Status', async ({ employmentStatusPage, userPage }) => {
        const employmentStatus = `Status-${Date.now()}`;

        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickAddButton();
        await employmentStatusPage.page.waitForLoadState('networkidle');
        await employmentStatusPage.enterNameField(employmentStatus);
        await employmentStatusPage.clickSaveButton();
        await employmentStatusPage.page.waitForLoadState('networkidle');

        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeGreaterThan(recordsCountBefore);

        // Assert the created row
        const row = await employmentStatusPage.getEmploymentStatusSavedRow(employmentStatus);
        await expect(row).toBeVisible();
        await expect(row).toContainText(employmentStatus);

    });

    test('Edit Employment Status', async({employmentStatusPage, userPage}) => {
        const employmentStatus = `Status-${Date.now()}`;
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickFirstEditButton();
        await employmentStatusPage.page.waitForLoadState('networkidle');

        await employmentStatusPage.clearNameField();
        await employmentStatusPage.enterNameField(employmentStatus);
        await employmentStatusPage.clickSaveButton();
        await employmentStatusPage.page.waitForLoadState('networkidle');

        expect(await userPage.currentRecordsCount()).toBe(recordsCountBefore);

        // Assert the created row
        const row = await employmentStatusPage.getEmploymentStatusSavedRow(employmentStatus);
        await expect(row).toBeVisible();
        await expect(row).toContainText(employmentStatus);
    })

    test('Delete an Employment Status', async({userPage}) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    })

}); //End 'Employment Status Group'Test Describe
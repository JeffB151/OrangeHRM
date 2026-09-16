import { test, expect } from '../../../fixtures';

test.describe('Job Categories Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ jobCategoriesPage }) => {
        await jobCategoriesPage.navigate();
    })

    test('Add Job Category', async ({ jobCategoriesPage, userPage }) => {
        const jobCategoryName = `Business-${Date.now()}`;
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickAddButton();
        await jobCategoriesPage.page.waitForLoadState('networkidle');
        await jobCategoriesPage.enterNameField(jobCategoryName);
        await jobCategoriesPage.clickSaveButton();
        await jobCategoriesPage.page.waitForLoadState('networkidle');

        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeGreaterThan(recordsCountBefore);

        const row = await jobCategoriesPage.getJobCategoryRow(jobCategoryName);
        await expect(row).toBeVisible();
        await expect(row).toContainText(jobCategoryName);
    });

    test('Edit Job Category', async({jobCategoriesPage, userPage, employmentStatusPage}) => {
        const jobCategoryName = `Business-${Date.now()}`;
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickFirstEditButton();
        await jobCategoriesPage.page.waitForLoadState('networkidle');
        await employmentStatusPage.clearNameField();
        await jobCategoriesPage.enterNameField(jobCategoryName);
        await jobCategoriesPage.clickSaveButton();
        await jobCategoriesPage.page.waitForLoadState('networkidle');

        expect(await userPage.currentRecordsCount()).toBe(recordsCountBefore);

        const row = await jobCategoriesPage.getJobCategoryRow(jobCategoryName);
        await expect(row).toBeVisible();
        await expect(row).toContainText(jobCategoryName);
    })

    test('Delete a Job Category', async({userPage}) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    })

}); //End 'Job Categories Group'Test Describe
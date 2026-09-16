import { test, expect } from '../../../fixtures';
import { faker } from '@faker-js/faker';
import { utils } from '../../../utils';

test.describe('Job Titles Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ jobTitlesPage }) => {
        await jobTitlesPage.navigate();
    })

    test('Add Job Title', async ({ jobTitlesPage, userPage }) => {
        const jobTitle = `Title-${Date.now()}`;
        const recordsCountBefore = await userPage.currentRecordsCount();
        const jobDescription = faker.person.jobDescriptor();

        await userPage.clickAddButton();
        await jobTitlesPage.enterJobTitle(jobTitle);
        await jobTitlesPage.enterJobDescription(jobDescription);
        await utils.uploadFile(jobTitlesPage.page, 'testFile.pdf');
        await jobTitlesPage.clickSave();

        expect(await userPage.currentRecordsCount()).toBeGreaterThan(recordsCountBefore);

        const row = await jobTitlesPage.getSavedRow(jobTitle);
        await expect(row).toBeVisible();
        await expect(row).toContainText(jobTitle);
        await expect(row).toContainText(jobDescription);

    });

    test('Edit Job Title', async ({ jobTitlesPage, userPage }) => {
        const jobTitle = faker.person.jobDescriptor() + `-${Date.now()}`;
        const jobDescription = faker.person.jobDescriptor();
        const recordsCountBefore = await userPage.currentRecordsCount();
        
        await userPage.clickFirstEditButton();
        await jobTitlesPage.page.waitForLoadState('networkidle');
        await jobTitlesPage.clearJobTitle();
        await jobTitlesPage.enterJobTitle(jobTitle);
        await jobTitlesPage.clearJobDescription();
        await jobTitlesPage.enterJobDescription(jobDescription);
        await jobTitlesPage.clearNote();

        const isVisible = await jobTitlesPage.browseButtonVisible();
        if (isVisible) { //No attachment exists, upload a new file
            await utils.uploadFile(jobTitlesPage.page, 'testFile.pdf');
            console.log('Uploading document as no attachment exists');
        } else { //Attachment already exists, handle the existing attachment
            await jobTitlesPage.handleExistingAttachment();
            console.log('Handling existing attachment');
        }

        await jobTitlesPage.clearNote();
        await jobTitlesPage.noteField.fill(faker.lorem.sentence());
        await jobTitlesPage.clickSave();
        await jobTitlesPage.page.waitForLoadState('networkidle');

        expect(await userPage.currentRecordsCount()).toBe(recordsCountBefore);

        const row = await jobTitlesPage.getSavedRow(jobTitle);
        await expect(row).toBeVisible();
        await expect(row).toContainText(jobTitle);
        await expect(row).toContainText(jobDescription);
    });

    test('Delete Job Title', async ({ userPage }) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    });

}); //End 'Job titles Group'Test Describe
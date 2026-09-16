import { test, expect } from '../../../fixtures';
import { faker } from '@faker-js/faker';
import { utils } from '../../../utils';

test.describe('Users Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ userPage }) => {
        await userPage.navigate();
    })

    test('Search User', async ({ userPage }) => {
        const user = await userPage.getSecondRowData();

        await userPage.enterSearchboxUsername(user.username);
        await userPage.clickSearch();

        expect(await userPage.currentRecordsCount()).toBe(1);
        await userPage.resetButton.click();

        await utils.selectDropdownOption(userPage.page, 'User Role', user.userRole);
        await userPage.clickSearch();
        expect(await userPage.currentRecordsCount()).toBeGreaterThan(0);
        await userPage.resetButton.click();

        await userPage.enterSearchboxEmployeeName(user.employeeName);
        await userPage.clickSearch();
        expect(await userPage.currentRecordsCount()).toBeGreaterThan(0);
        await userPage.resetButton.click();

        await utils.selectDropdownOption(userPage.page, 'Status', user.status);
        await userPage.clickSearch();
        expect(await userPage.currentRecordsCount()).toBeGreaterThan(0);
        await userPage.resetButton.click();
    });

    test('Add User', async ({ userPage }) => {
        const password = utils.passwordGenerator(12);
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickAddButton();
        const userRole = await userPage.selectUserRole();
        const employeeName = await userPage.enterEmployeeName("a");
        const employeeStatus = await userPage.selectStatus();
        const username = await userPage.enterUsername(faker.internet.username());
        await userPage.enterPassword(password);
        await userPage.clickSave();

        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeGreaterThan(recordsCountBefore);

        // Search for the added user:
        await userPage.enterSearchboxUsername(username);
        await userPage.clickSearch();

        const row = await userPage.getSavedRow(username);
        await expect(row).toBeVisible();
        await expect(row).toContainText(username);
        await expect(row).toContainText(userRole);
        await expect(row).toContainText(userPage.formatEmployeeName(employeeName)); // Omit the middle name, to match with row name
        await expect(row).toContainText(employeeStatus);
    });

    test('Edit User', async ({ userPage }) => {
        const password = utils.passwordGenerator(12);
        const recordsCountBefore = await userPage.currentRecordsCount();

        await userPage.clickfirstEditableRowEditButton(); // Avoid the "Admin" username row since it can't be edited.
        const userRole = await userPage.selectUserRole();
        const employeeName = await userPage.changeNewEmployeeName("a");
        const employeeStatus = await userPage.selectStatus();
        const username = await userPage.enterUsername(faker.internet.username());
        await userPage.clickChangePasswordCheckbox();
        await userPage.enterPassword(password);
        await userPage.clickSave();

        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBe(recordsCountBefore);

         // Search for the added user:
        await userPage.enterSearchboxUsername(username);
        await userPage.clickSearch();

        const row = await userPage.getSavedRow(username);
        await expect(row).toBeVisible();
        await expect(row).toContainText(username);
        await expect(row).toContainText(userRole);
        await expect(row).toContainText(userPage.formatEmployeeName(employeeName)); // Omit the middle name, to match with row name
        await expect(row).toContainText(employeeStatus);
    });

    test('Delete User', async ({ userPage }) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstEditableRowDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    });

}); // End 'Users Group' Test Describe
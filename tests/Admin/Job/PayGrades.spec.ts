import { test, expect } from '../../../fixtures';
import { faker } from '@faker-js/faker';
import { utils } from '../../../utils';

test.describe('Pay Grades Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ payGradesPage }) => {
        await payGradesPage.navigate();
    })

    test('Add Pay Grade and associated Currency', async ({ payGradesPage, userPage }) => {
        const payGradeName = faker.string.alphanumeric({ length: { min: 5, max: 10 } });
        const salary = payGradesPage.generateSalaryRange();
        const minSalary = (await salary).minimumSalary.toString();
        const maxSalary = (await salary).maximumSalary.toString();

        // Format salaries with comma, so they can be asserted further below.
        const expectedMinSalary = Number(minSalary).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        const expectedMaxSalary = Number(maxSalary).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        // Add Pay Grade:
        await userPage.clickAddButton();
        await payGradesPage.enterName(payGradeName);
        await payGradesPage.clickPayGradeSaveButton();

        // Add Currency:
        await userPage.clickAddButton();
        await utils.selectRandomDropdownOption(payGradesPage.page, "Currency");
        await payGradesPage.enterMinimumSalaryField(minSalary, 2)
        await payGradesPage.enterMaximumSalaryField(maxSalary, 3);
        await payGradesPage.clickCurrencySaveButton();
        await payGradesPage.page.waitForLoadState('networkidle');

        await expect(payGradesPage.page.getByText(Number(expectedMinSalary).toFixed(2))).toBeVisible();
        await expect(payGradesPage.page.getByText(Number(expectedMaxSalary).toFixed(2))).toBeVisible();
    });

    test('Edit Pay Grade', async ({userPage, payGradesPage}) => {
        const payGradeName = faker.string.alphanumeric({ length: { min: 5, max: 10 } });
        const salary = payGradesPage.generateSalaryRange();
        const minSalary = (await salary).minimumSalary.toString();
        const maxSalary = (await salary).maximumSalary.toString();

        // Format salaries with comma, so they can be asserted further below.
        const expectedMinSalary = Number(minSalary).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        const expectedMaxSalary = Number(maxSalary).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        await userPage.clickFirstEditButton();
        await payGradesPage.page.waitForLoadState('networkidle');
        await payGradesPage.enterName(payGradeName);
        await payGradesPage.clickPayGradeSaveButton();
        await payGradesPage.waitForSuccessToast();
        await payGradesPage.clickCancelButton();

        const row = await payGradesPage.getSavedRow(payGradeName);
        await expect(row).toBeVisible();
        await expect(row).toContainText(payGradeName);
    })

    test('Delete a Paygrade', async({userPage}) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    })

}); //End 'Pay Grades Group'Test Describe
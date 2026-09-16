import { Page, Locator, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class PayGradesPage {
    readonly page: Page;
    readonly nameField: Locator;
    readonly cancelButton: Locator;
    readonly saveButton: Locator;
    readonly salaryField: Locator;
    readonly loadingSpinner: Locator;
    readonly createdRows: Locator;
    readonly successToastMsg: Locator;


    constructor(page: Page) {
        this.page = page;
        this.nameField = page.getByRole('textbox').last()
        this.cancelButton = page.getByRole('button', { name: /Cancel/i })
        this.saveButton = page.locator('button').filter({ hasText: 'Save' })
        this.salaryField = page.getByRole('textbox');
        this.loadingSpinner = this.page.locator('.oxd-loading-spinner');
        this.createdRows = page.locator('.oxd-table-row');
        this.successToastMsg = page.locator('div.oxd-toast.oxd-toast--success.oxd-toast-container--toast:visible');
    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/viewPayGrades');
    }

    async enterName(name: string) {
        await this.nameField.clear();
        await this.nameField.fill(name);
    }

    async enterMinimumSalaryField(minSalary: string, nthPosition: number) {
        await this.salaryField.nth(nthPosition).fill(minSalary);
    }

    async enterMaximumSalaryField(maxSalary: string, nthPosition: number) {
        await this.salaryField.nth(nthPosition).fill(maxSalary);
    }

    async clickCancelButton(): Promise<void> {
        await this.cancelButton.click();
        await this.page.waitForLoadState('domcontentloaded');

        await expect(
            this.page.getByText("Pay Grades")
        ).toBeVisible({ timeout: 10000 });
    }

    async waitForSuccessToast(): Promise<void> {
    await expect(this.successToastMsg).toBeVisible();
}

    async clickPayGradeSaveButton() {
        await this.saveButton.first().click();
        await this.page.waitForURL(/payGrade/i);

        // await this.page.waitForLoadState('domcontentloaded');

        // await expect(
        //     this.page.getByText("Edit Pay Grade")
        // ).toBeVisible({ timeout: 10000 });
    }

    async clickCurrencySaveButton() {
        await this.saveButton.last().click();
        //await this.page.waitForURL(/payGrade/i);
        await this.page.waitForLoadState('domcontentloaded');

        await expect(
            this.page.getByText("Edit Pay Grade")
        ).toBeVisible({ timeout: 10000 });

    }

    async getSavedRow(payGradeName: string): Promise<Locator> {
        return this.createdRows.filter({ hasText: `${payGradeName}` })
    }

    async generateSalaryRange() {
        const minimumSalary = faker.number.int({
            min: 30000,
            max: 100000,
        });

        const maximumSalary = faker.number.int({
            min: minimumSalary + 1,
            max: minimumSalary + 50000,
        });

        return {
            minimumSalary,
            maximumSalary,
        };
    }

    async waitForLoadingSpinnerHidden() {
        await expect(this.loadingSpinner).toBeHidden();
    }





}
import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../../utils';

export class JobCategoriesPage {
    readonly page: Page;

    readonly jobTitleField: Locator;
    readonly nameField: Locator;
    readonly saveButton: Locator;
    readonly jobCategoryRow: Locator;

    constructor(page: Page) {
        this.page = page;
        this.jobTitleField = page.getByRole('textbox').nth(1)
        this.nameField = page.getByRole('textbox').last()
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.jobCategoryRow = page.locator('.oxd-table-row')

    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/jobCategory');
    }

    async enterNameField(jobCategoryName: string): Promise<void> {
        await this.nameField.fill(jobCategoryName);
    }

    async clickSaveButton() {
        await this.saveButton.click();

        await this.page.waitForLoadState('domcontentloaded');

        await expect(
            this.page.getByText(/Records?\s+Found/)
        ).toBeVisible({ timeout: 10000 });
    }

    async getJobCategoryRow(jobCategoryName: string): Promise<Locator> {
        return this.jobCategoryRow.filter({ hasText: `${jobCategoryName}` })
    }




}
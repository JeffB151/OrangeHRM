import { Page, Locator, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class EmploymentStatusPage {
    readonly page: Page;

    readonly nameField: Locator;
    readonly saveButton: Locator;
    readonly savedRow: Locator;


    constructor(page: Page) {
        this.page = page;
        this.nameField = page.getByRole('textbox').last()
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.savedRow = page.locator('.oxd-table-row')

    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/employmentStatus');
    }

    async clickSaveButton() {
        await this.saveButton.click();

        await this.page.waitForLoadState('domcontentloaded');

        await expect(
            this.page.getByText(/Records?\s+Found/)
        ).toBeVisible({ timeout: 10000 });
    }

    async getEmploymentStatusSavedRow(empStatus: string): Promise<Locator> {
        return this.savedRow.filter({ hasText: `${empStatus}` })
    }

    async enterNameField(status: string): Promise<void> {
        await this.nameField.fill(status);
    }

    async clearNameField(): Promise<void> {
        await this.nameField.clear();
    }






}
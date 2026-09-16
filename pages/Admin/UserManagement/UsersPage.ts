import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../../utils';

export class AddUserPage {
    readonly page: Page;

    readonly addButton: Locator;
    readonly firstDeleteButton: Locator;
    readonly deleteConfirmationButton: Locator;
    readonly firstEditButton: Locator;
    readonly employeeNameTextbox: Locator;
    readonly usernameTextbox: Locator;
    readonly passwordTextbox: Locator;
    readonly confirmPasswordTextbox: Locator;
    readonly changePasswordCheckbox: Locator;
    readonly saveButton: Locator;
    readonly rows: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly searchBoxUsername: Locator;
    readonly searchBoxEmployeeName: Locator;
    readonly successToastMsg: Locator;
    readonly firstEditableRowEditButton: Locator;
    readonly firstEditableRowDeleteButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstDeleteButton = page.locator('i.bi-trash').nth(1);
        this.deleteConfirmationButton = page.getByRole('button', { name: 'Yes, Delete' })
        this.firstEditButton = page.locator('i.bi-pencil-fill').first();
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.employeeNameTextbox = page.getByRole('textbox').nth(1)
        this.usernameTextbox = page.getByRole('textbox').nth(2)
        this.passwordTextbox = page.getByRole('textbox').nth(3)
        this.confirmPasswordTextbox = page.getByRole('textbox').last()
        this.changePasswordCheckbox = page.locator('label:has-text("Yes")')
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.rows = page.locator('.oxd-table-body .oxd-table-row');
        this.searchButton = page.getByRole('button', { name: 'Search' })
        this.resetButton = page.getByRole('button', { name: 'Reset' })
        this.searchBoxUsername = page.getByRole('textbox').nth(1)
        this.searchBoxEmployeeName = page.getByRole('textbox').nth(2)
        this.successToastMsg = page.locator('div.oxd-toast.oxd-toast--success.oxd-toast-container--toast:visible');
        this.firstEditableRowEditButton = page.locator("xpath=(//div[contains(@class, 'checkbox')]/div[contains(@class, 'wrapper')]/ancestor::div[contains(@class, 'oxd-table-row')]//button/i[contains(@class, 'pencil')])[1]")
        this.firstEditableRowDeleteButton = page.locator("xpath=(//div[contains(@class, 'checkbox')]/div[contains(@class, 'wrapper')]/ancestor::div[contains(@class, 'oxd-table-row')]//button/i[contains(@class, 'trash')])[1]")
    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/viewSystemUsers');
    }

    async currentRecordsCount(): Promise<number> {
        await this.page.waitForLoadState('domcontentloaded');
        const summary = this.page.getByText(/Records?\s+Found/);
        await expect(summary).toBeVisible();
        const text = await summary.textContent();
        const match = text?.match(/\d+/);
        return match ? Number(match[0]) : 0;
    }

    async clickFirstDeleteButton() {
        await this.firstDeleteButton.click();
    }

    async clickFirstEditableRowDeleteButton(): Promise<void> {
        await this.firstEditableRowDeleteButton.click();
    }

    async clickDeleteConfirmationButton() {
        await this.deleteConfirmationButton.click();
    }

    async clickFirstEditButton(): Promise<void> {
        await this.firstEditButton.click();
    }

    async clickfirstEditableRowEditButton() {
        await this.firstEditableRowEditButton.click();
    }

    async clickAddButton() {
        await this.addButton.click();
    }

    async selectUserRole(): Promise<string> {
        return await utils.selectRandomDropdownOption(this.page, 'User Role');
    }

    async enterEmployeeName(search: string): Promise<string> {
        await this.employeeNameTextbox.clear();
        await this.employeeNameTextbox.fill(search);
        const options = this.page.locator(".oxd-autocomplete-option");
        await expect(options.first()).toBeVisible();
        await expect(options.first()).not.toHaveText(/Searching/i);

        const employeeName =
            (await options.first().textContent())?.trim() ?? "";

        await options.first().click();
        return employeeName;
    }

    async changeNewEmployeeName(search: string): Promise<string> {
        await this.employeeNameTextbox.clear();
        await this.employeeNameTextbox.fill(search);

        await expect(this.page.locator('.oxd-autocomplete-option').first()).not.toHaveText(/Searching/i);

        // Ignore the currently selected employee
        const options = this.page.locator('.oxd-autocomplete-option:not(.--selected)');
        await expect(options.first()).toBeVisible();

        const employeeName = (await options.first().textContent())?.trim() ?? "";
        await options.first().click();

        await expect(this.employeeNameTextbox).toHaveValue(employeeName);
        return employeeName;
    }

    async selectStatus(): Promise<string> {
        return await utils.selectRandomDropdownOption(this.page, 'Status');
    }

    async enterUsername(username: string): Promise<string> {
        await this.usernameTextbox.fill(username);
        return username;
    }

    async enterPassword(password: string): Promise<string> {
        await this.passwordTextbox.fill(password);
        await this.confirmPasswordTextbox.fill(password);
        return password;
    }

    async clickChangePasswordCheckbox(): Promise<void> {
        await this.changePasswordCheckbox.click();
    }

    async clickSave() {
        await this.saveButton.click();

        await this.page.waitForURL(/viewSystemUsers/);

        await expect(
            this.page.getByText(/Records?\s+Found/)
        ).toBeVisible({ timeout: 15000 });
    }

    async waitForSuccessToast(): Promise<void> {
        await expect(this.successToastMsg).toBeVisible();
    }

    async clickReset() {
        await this.resetButton.click();
    }

    async clickSearch() {
        await this.searchButton.click();
    }

    async enterSearchboxUsername(username: string): Promise<string> {
        await this.searchBoxUsername.fill(username);
        return username;
    }

    async enterSearchboxEmployeeName(searchName: string): Promise<string> {
        await this.searchBoxEmployeeName.fill(searchName);
        const options = this.page.locator(".oxd-autocomplete-option");
        await expect(options.first()).toBeVisible();
        await expect(options.first()).not.toHaveText(/Searching/i);

        const searchEmpName =
            (await options.first().textContent())?.trim() ?? "";

        await options.first().click();
        return searchEmpName;
    }

    async getSavedRow(savedUsername: string): Promise<Locator> {
        return this.rows.filter({ hasText: `${savedUsername}` })
    }

    private row(index: number) {
        return this.rows.nth(index);
    }

    async getRowData(index: number) {
        const cells = this.row(index).locator('.oxd-table-cell');

        return {
            username: (await cells.nth(1).textContent())?.trim() ?? '',
            userRole: (await cells.nth(2).textContent())?.trim() ?? '',
            employeeName: (await cells.nth(3).textContent())?.trim() ?? '',
            status: (await cells.nth(4).textContent())?.trim() ?? '',
        };
    }

    async getSecondRowData() {
        return this.getRowData(1);
    }

    formatEmployeeName(fullName: string): string {
        const parts = fullName
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        switch (parts.length) {
            case 0:
                return '';
            case 1:
                return parts[0];
            case 2:
                return `${parts[0]} ${parts[1]}`;
            default:
                return `${parts[0]} ${parts[parts.length - 1]}`;
        }
    }



}
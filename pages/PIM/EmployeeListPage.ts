import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../utils';

export class EmployeeListPage {
    readonly page: Page;

    readonly addButton: Locator;
    readonly firstNameField: Locator;
    readonly middleNameField: Locator;
    readonly lastNameField: Locator;
    readonly employeeIdField: Locator;
    readonly createLoginDetailsSlider: Locator;
    readonly userNameField: Locator;
    readonly enabledRadioButton: Locator;
    readonly disabledRadioButton: Locator;
    readonly passwordField: Locator;
    readonly passwordConfirmField: Locator;
    readonly employeeIdSearchField: Locator;
    readonly createdRow: Locator;
    readonly employeeIdError: Locator;


    constructor(page: Page) {
        this.page = page;
        this.addButton = page.getByText('Add', { exact: true })
        this.firstNameField = page.getByRole('textbox', { name: 'First Name' })
        this.middleNameField = page.getByRole('textbox', { name: 'Middle Name'})
        this.lastNameField = page.getByRole('textbox', { name: 'Last Name'})
        this.employeeIdField = page.getByRole('textbox').nth(4)
        this.createLoginDetailsSlider = page.locator('.oxd-switch-input')
        this.userNameField = page.getByRole('textbox').nth(5)
        this.enabledRadioButton = page.locator('.oxd-radio-wrapper').filter({ hasText: 'Enabled' })
        this.disabledRadioButton = page.locator('.oxd-radio-wrapper').filter({ hasText: 'Disabled' })
        this.passwordField = page.locator('input[type="password"]').first()
        this.passwordConfirmField = page.locator('input[type="password"]').last()
        this.employeeIdSearchField = page.getByRole('textbox').nth(2);
        this.createdRow = page.locator('.oxd-table-row').last();
        this.employeeIdError = page.getByText('Employee Id already exists');


    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/pim/viewEmployeeList');
    }

    async getAddButton(): Promise<Locator> {
        return this.addButton;
    }

    async getFirstNameField(): Promise<Locator> {
        return this.firstNameField;
    }

    async getMiddleNameField(): Promise<Locator> {
        return this.middleNameField;
    }

    async getLastNameField(): Promise<Locator> {
        return this.lastNameField;
    }

    async getEmployeeIdField(): Promise<Locator> {
        return this.employeeIdField;
    }

    async getCreateLoginDetailsSlider(): Promise<Locator> {
        return this.createLoginDetailsSlider;
    }

    async getUserNameField(): Promise<Locator> {
        return this.userNameField;
    }

    async getEnabledRadioButton(): Promise<Locator> {
        return this.enabledRadioButton;
    }

    async getDisabledRadioButton(): Promise<Locator> {
        return this.disabledRadioButton;
    }

    async getPassworldField(): Promise<Locator> {
        return this.passwordField;
    }

    async getPasswordConfirmField(): Promise<Locator> {
        return this.passwordConfirmField;
    }

    async getEmployeeIdSearchField(): Promise<Locator> {
        return this.employeeIdSearchField;
    }

    async getCreatedRow(employeeId: string): Promise<Locator> {
        return this.createdRow.filter({ hasText: `${employeeId}` })
    }

    async getEmployeeIdError(): Promise<Locator> {
        return this.employeeIdError;
    }
    
}
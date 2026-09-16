import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../../utils';

export class LocationsPage {
    readonly page: Page;

    readonly addLocationText: Locator;
    readonly editLocationText: Locator;
    readonly addButton: Locator;
    readonly nameField: Locator;
    readonly cityField: Locator;
    readonly stateField: Locator;
    readonly zipcodeField: Locator;
    readonly phoneField: Locator;
    readonly faxField: Locator;
    readonly addressField: Locator;
    readonly notesField: Locator;
    readonly searchNameField: Locator;
    readonly createdRow: Locator;
    readonly firstEditButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.addLocationText = page.getByText('Add Location', { exact: true });
        this.editLocationText = page.getByText('Edit Location', { exact: true });
        this.addButton = page.getByText('Add', { exact: true });
        this.nameField = page.locator('.oxd-input').nth(1)
        this.cityField = page.locator('.oxd-input').nth(2)
        this.stateField = page.locator('.oxd-input').nth(3)
        this.zipcodeField = page.locator('.oxd-input').nth(4)
        this.phoneField = page.locator('.oxd-input').nth(5)
        this.faxField = page.locator('.oxd-input').nth(6)
        this.addressField = page.locator('.oxd-textarea').nth(0)
        this.notesField = page.locator('.oxd-textarea').nth(1)

        this.searchNameField = page.getByRole('textbox').nth(1)
        this.createdRow = page.locator('.oxd-table-row')

        this.firstEditButton = page.locator('i.bi-pencil-fill').first()

    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/viewLocations');
    }

    async fillNameField(name: string): Promise<void> {
        await expect(this.addLocationText).toBeVisible();
        await this.nameField.fill(name);
    }

    async editFillNameField(name: string): Promise<void> {
        await this.editLocationText.waitFor({ state: 'visible' });
        await expect(this.nameField).toBeEditable();
        await this.nameField.click();
        await this.nameField.fill(name);
    }

    async fillCityField(city: string): Promise<void> {
        await this.cityField.fill(city);
    }

    async fillStateField(state: string): Promise<void> {
        await this.stateField.fill(state);
    }

    async fillZipcodeField(zipcode: string): Promise<void> {
        await this.zipcodeField.fill(zipcode);
    }

    async fillPhoneField(phoneNumber: string): Promise<void> {
        await this.phoneField.fill(phoneNumber);
    }

    async fillFaxField(faxNumber: string): Promise<void> {
        await this.faxField.fill(faxNumber);
    }

    async fillAddressField(address: string): Promise<void> {
        await this.addressField.fill(address);
    }

    async fillNotesField(notes: string): Promise<void> {
        await this.notesField.fill(notes);
    }

    async fillSearchNameField(searchTerm: string): Promise<void> {
        await expect(this.addButton).toBeVisible();
        await this.searchNameField.fill(searchTerm);
    }

    async getCreatedRow(locationName: string): Promise<Locator> {
        return this.createdRow.filter({ hasText: `${locationName}` })
    }

    async clickFirstEditButton(): Promise<void> {
        await this.firstEditButton.click();
    }


}
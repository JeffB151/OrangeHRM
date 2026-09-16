import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../../utils';

export class GeneralInformationPage {
    readonly page: Page;

    readonly editSlider: Locator;
    readonly organizationNameField: Locator;
    readonly registrationNumberField: Locator;
    readonly taxIdField: Locator;
    readonly phoneNumberField: Locator;
    readonly faxNumberField: Locator;
    readonly emailField: Locator;
    readonly address1Field: Locator;
    readonly address2Field: Locator;
    readonly cityField: Locator;
    readonly stateField: Locator;
    readonly zipcodeField: Locator;
    readonly notesField: Locator;


    constructor(page: Page) {
        this.page = page;
        this.editSlider = page.getByRole('checkbox', { name: 'Edit' });
        this.organizationNameField = page.getByRole('textbox').nth(1)
        this.registrationNumberField = page.getByRole('textbox').nth(2)
        this.taxIdField = page.getByRole('textbox').nth(3)
        this.phoneNumberField = page.getByRole('textbox').nth(4)
        this.faxNumberField = page.getByRole('textbox').nth(5)
        this.emailField = page.getByRole('textbox').nth(6)
        this.address1Field = page.getByRole('textbox').nth(7)
        this.address2Field = page.getByRole('textbox').nth(8)
        this.cityField = page.getByRole('textbox').nth(9)
        this.stateField = page.getByRole('textbox').nth(10)
        this.zipcodeField = page.getByRole('textbox').nth(11)
        this.notesField = page.getByRole('textbox').nth(12)
    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/viewOrganizationGeneralInformation');
    }

    async clickEditSlider(): Promise<void> {
        await expect(this.editSlider).toBeVisible();
        await this.editSlider.check();
    }

    async fillOrgizationField(organizationName: string): Promise<void> {
        await this.organizationNameField.waitFor({ state: 'visible' });
        await expect(this.organizationNameField).toBeEditable();
        await this.organizationNameField.click();
        await this.organizationNameField.clear();
        await this.organizationNameField.fill(organizationName);
    }

    async fillRegisgtrationNumber(registrationNumber: string): Promise<void> {
        await this.registrationNumberField.clear();
        await this.registrationNumberField.fill(registrationNumber);
    }

    async fillTaxId(taxId: string): Promise<void> {
        await this.taxIdField.clear();
        await this.taxIdField.fill(taxId);
    }

    async fillPhoneNumber(phoneNumber: string): Promise<void> {
        await this.phoneNumberField.clear();
        await this.phoneNumberField.fill(phoneNumber);
    }

    async fillFaxNumber(faxNumber: string): Promise<void> {
        await this.faxNumberField.clear();
        await this.faxNumberField.fill(faxNumber);
    }

    async fillEmail(emailAddress: string): Promise<void> {
        await this.emailField.clear();
        await this.emailField.fill(emailAddress);
    }

    async fillAddress1(address1: string): Promise<void> {
        await this.address1Field.clear();
        await this.address1Field.fill(address1);
    }

    async fillAddress2(address2: string): Promise<void> {
        await this.address2Field.clear();
        await this.address2Field.fill(address2);
    }

    async fillCity(city: string): Promise<void> {
        await this.cityField.clear();
        await this.cityField.fill(city);
    }

    async fillState(state: string): Promise<void> {
        await this.stateField.clear();
        await this.stateField.fill(state);
    }

    async fillZipcode(zipcode: string): Promise<void> {
        await this.zipcodeField.clear();
        await this.zipcodeField.fill(zipcode);
    }

    async fillNotes(notes: string): Promise<void> {
        await this.notesField.clear();
        await this.notesField.fill(notes);
    }

}
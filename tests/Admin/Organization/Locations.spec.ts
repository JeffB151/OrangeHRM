import { test, expect } from '../../../fixtures';
import { fakerEN } from '@faker-js/faker';
import { utils } from '../../../utils';

test.describe('Locations Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ locationsPage }) => {
        await locationsPage.navigate();
    })

    test('Save a new Location', async ({ locationsPage }) => {
        const nameLocation = `loc-${Date.now()}`
        const city = fakerEN.location.city();
        const state = fakerEN.location.state();
        const zipcode = fakerEN.location.zipCode();
        const phoneNumber = fakerEN.phone.number({ style: 'national' });
        const faxNumber = fakerEN.phone.number({ style: 'national' });
        const address = fakerEN.location.postalAddress();
        const notes = fakerEN.lorem.sentence();

        await utils.clickAddButton(locationsPage.page);
        await locationsPage.fillNameField(nameLocation);
        await locationsPage.fillCityField(city);
        await locationsPage.fillStateField(state);
        await locationsPage.fillZipcodeField(zipcode);
        const country = await utils.selectRandomDropdownOption(locationsPage.page, "Country")
        await locationsPage.fillPhoneField(phoneNumber);
        await locationsPage.fillFaxField(faxNumber);
        await locationsPage.fillAddressField(address);
        await locationsPage.fillNotesField(notes);
        await utils.clickSaveButton(locationsPage.page);

        // Search to verify record has been added:
        await locationsPage.fillSearchNameField(nameLocation);
        await utils.clickSearchButton(locationsPage.page);

        const row = await locationsPage.getCreatedRow(nameLocation);
        await expect(row).toBeVisible();
        await expect(row).toContainText(nameLocation);
        await expect(row).toContainText(city);
        await expect(row).toContainText(country);
        await expect(row).toContainText(phoneNumber);
    });

    test('Edit a location record', async ({ locationsPage, payGradesPage }) => {
        const nameLocation = `loc-${Date.now()}`
        const city = fakerEN.location.city();
        const state = fakerEN.location.state();
        const zipcode = fakerEN.location.zipCode();
        const phoneNumber = fakerEN.phone.number({ style: 'national' });
        const faxNumber = fakerEN.phone.number({ style: 'national' });
        const address = fakerEN.location.postalAddress();
        const notes = fakerEN.lorem.sentence();

        await locationsPage.clickFirstEditButton();
        await locationsPage.editFillNameField(nameLocation);
        await locationsPage.fillCityField(city);
        await locationsPage.fillStateField(state);
        await locationsPage.fillZipcodeField(zipcode);
        const country = await utils.selectRandomDropdownOption(locationsPage.page, "Country")
        await locationsPage.fillPhoneField(phoneNumber);
        await locationsPage.fillFaxField(faxNumber);
        await locationsPage.fillAddressField(address);
        await locationsPage.fillNotesField(notes);
        await utils.clickSaveButton(locationsPage.page);
        await payGradesPage.waitForSuccessToast();

        // Search to verify record has been added:
        await locationsPage.fillSearchNameField(nameLocation);
        await utils.clickSearchButton(locationsPage.page);

        const row = await locationsPage.getCreatedRow(nameLocation);
        await expect(row).toBeVisible();
        await expect(row).toContainText(nameLocation);
        await expect(row).toContainText(city);
        await expect(row).toContainText(country);
        await expect(row).toContainText(phoneNumber);
    });

    test('Delete a Location record', async({userPage}) => {
        const recordsCountBefore = await userPage.currentRecordsCount();
        await userPage.clickFirstDeleteButton();
        await userPage.clickDeleteConfirmationButton();
        const recordsCountAfter = await userPage.currentRecordsCount();
        expect(recordsCountAfter).toBeLessThan(recordsCountBefore);
    })

}); //End 'Locations Group'Test Describe
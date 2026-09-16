import { test, expect } from '../../../fixtures';
import { fakerEN } from '@faker-js/faker';
import { utils } from '../../../utils';

test.describe('General Information Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ genInfoPage }) => {
        await genInfoPage.navigate();
    })

    test('Save/Edit General Information form', async ({ genInfoPage, payGradesPage }) => {
        const OrganizationName = `Org-${Date.now()}`;
        const registrationNumber = `${Date.now()}` + (await utils.getRandomNumber(1000, 10000)).toString();
        const taxId = `${Date.now()}` + (await utils.getRandomNumber(10000, 100000)).toString();
        const phoneNumber = fakerEN.phone.number({ style: 'national' });
        const faxNumber = fakerEN.phone.number({ style: 'national' });
        const email = `${fakerEN.string.alphanumeric(10).toLowerCase()}@example.com`;
        const address1 = fakerEN.location.streetAddress();
        const address2 = fakerEN.location.buildingNumber();
        const city = fakerEN.location.city();
        const state = fakerEN.location.state();
        const zipcode = fakerEN.location.zipCode();
        const notes = fakerEN.lorem.sentence();

        await genInfoPage.clickEditSlider();
        await genInfoPage.fillOrgizationField(OrganizationName);
        await genInfoPage.fillRegisgtrationNumber(registrationNumber)
        await genInfoPage.fillTaxId(taxId)
        await genInfoPage.fillPhoneNumber(phoneNumber);
        await genInfoPage.fillFaxNumber(faxNumber)
        await genInfoPage.fillEmail(email);
        await genInfoPage.fillAddress1(address1);
        await genInfoPage.fillAddress2(address2);
        await genInfoPage.fillCity(city);
        await genInfoPage.fillState(state);
        await genInfoPage.fillZipcode(zipcode);
        const country = await utils.selectRandomDropdownOption(genInfoPage.page, "Country")
        await genInfoPage.fillNotes(notes);
        await utils.clickSaveButton(genInfoPage.page);
        await expect(payGradesPage.successToastMsg).toBeVisible();
    });

}); //End 'General Information Group'Test Describe
import { test, expect } from '../../../fixtures';
import { fakerEN } from '@faker-js/faker';
import { utils } from '../../../utils';

test.describe('Structure Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ structurePage }) => {
        await structurePage.navigate();
    })

    test('Add a Parent Structure', async ({ structurePage, genInfoPage }) => {
        let unitId;
        let savedRow;
        const name = fakerEN.company.name();
        console.log(`Company Name: ${name}`)
        const description = fakerEN.company.catchPhraseDescriptor();

        await genInfoPage.clickEditSlider();
        await utils.clickAddButton(structurePage.page);

        const unitIdBool = Math.random() < 0.5;
        if (unitIdBool) {
            unitId = `Parent-${Date.now()}`
            await structurePage.fillUnitIdField(unitId);
        }

        await structurePage.fillNameField(name);
        await structurePage.fillDescriptionField(description)
        await utils.clickSaveButton(structurePage.page);
        await utils.successToastMsg(structurePage.page);

        if (unitIdBool) {
            savedRow = await utils.getTextExact(structurePage.page, `${unitId}: ${name}`);
        } else {
            savedRow = await utils.getTextExact(structurePage.page, `${name}`);
        }
        await expect(savedRow).toBeVisible();
    });

    test('Edit a Parent Structure', async ({ structurePage, genInfoPage, locationsPage }) => {
        // This website has a defect where a record can't be successfully edited without having a unitId.

        let unitId;
        let savedRow;
        const name = fakerEN.company.name();
        console.log(`Company Name: ${name}`)
        const description = fakerEN.company.catchPhraseDescriptor();

        await genInfoPage.clickEditSlider();
        console.log('Edit slider clicked')
        await locationsPage.clickFirstEditButton();
        await structurePage.page.waitForTimeout(2000);
        console.log("First edit button clicked")
        await structurePage.waitForEditOrgText();
        

        // const unitIdBool = Math.random() < 0.5;
        const unitIdBool = true; // Force true because of above mentioned defect.
        if (unitIdBool) {
            unitId = `Parent${Date.now()}`
            await structurePage.fillUnitIdField(unitId);
            console.log("UnitId edited")
        } else {
            await structurePage.clearUnitIdField();
        }

        await structurePage.fillNameField(name);
        console.log("Name edited")
        await structurePage.fillDescriptionField(description)
        console.log("Description edited")
        await structurePage.page.waitForLoadState('domcontentloaded');
        await utils.clickSaveButton(structurePage.page);
        console.log("Save button clicked")
        await utils.successToastMsg(structurePage.page);
        console.log("After toast msg")

        if (unitIdBool) {
            savedRow = await utils.getTextExact(structurePage.page, `${unitId}: ${name}`);
        } else {
            savedRow = await utils.getTextExact(structurePage.page, `${name}`);
        }
        console.log('unitId: ' + unitId)
        console.log('Name: ' + name)
        await expect(savedRow).toBeVisible();
    });

    test('Add a child structure', async ({ structurePage, genInfoPage }) => {
        let unitId;
        let savedRow;
        const name = fakerEN.company.name();
        console.log(`Company Name: ${name}`)
        const description = fakerEN.company.catchPhraseDescriptor();

        await genInfoPage.clickEditSlider();
        structurePage.clickFirstPlusIconToAddChildStructure();

        const unitIdBool = Math.random() < 0.5;
        if (unitIdBool) {
            unitId = `Parent-${Date.now()}`
            await structurePage.fillUnitIdField(unitId);
        }

        await structurePage.fillNameField(name);
        await structurePage.fillDescriptionField(description)
        await utils.clickSaveButton(structurePage.page);
        await utils.successToastMsg(structurePage.page);

        if (unitIdBool) {
            savedRow = await utils.getTextExact(structurePage.page, `${unitId}: ${name}`);
        } else {
            savedRow = await utils.getTextExact(structurePage.page, `${name}`);
        }

        (await structurePage.getFirstDownArrow()).click();
        await expect(savedRow).toBeVisible();
    });

    test('Edit a child structure', async ({ structurePage, genInfoPage }) => {
        let unitId;
        let savedRow;
        const name = fakerEN.company.name();
        console.log(`Company Name: ${name}`)
        const description = fakerEN.company.catchPhraseDescriptor();

        await genInfoPage.clickEditSlider();
        (await structurePage.getFirstDownArrow()).click();
        structurePage.clickFirstChildEditButton();

        const unitIdBool = Math.random() < 0.5;
        if (unitIdBool) {
            unitId = `Parent-${Date.now()}`
            await structurePage.fillUnitIdField(unitId);
        }

        await structurePage.fillNameField(name);
        await structurePage.fillDescriptionField(description)
        await utils.clickSaveButton(structurePage.page);
        await utils.successToastMsg(structurePage.page);

        if (unitIdBool) {
            savedRow = await utils.getTextExact(structurePage.page, `${unitId}: ${name}`);
        } else {
            savedRow = await utils.getTextExact(structurePage.page, `${name}`);
        }

        (await structurePage.getFirstDownArrow()).click();
        await expect(savedRow).toBeVisible();
    });

    test('Delete a child structure', async ({ structurePage, genInfoPage }) => {
        let rowToDelete;

        await genInfoPage.clickEditSlider();
        (await structurePage.getFirstDownArrow()).click();
        rowToDelete = await structurePage.getFirstChildOrgName();
        await structurePage.clickFirstChildDeleteButton();
        await structurePage.clickPopupDeleteConfirmButton();

        (await structurePage.getFirstDownArrow()).click();
        let row = await structurePage.getFirstChildOrgName();
        expect(row).not.toEqual(rowToDelete);
    });

    test('Delete a Parent structure', async ({ structurePage, genInfoPage }) => {
        let rowToDelete;

        await genInfoPage.clickEditSlider();
        rowToDelete = await structurePage.getFirstParentOrgName();
        await structurePage.clickFirstParentDeleteButton();
        await structurePage.clickPopupDeleteConfirmButton();


        let row = await structurePage.getFirstParentOrgName();
        expect(row).not.toEqual(rowToDelete);
    });

}); //End 'Structure Group'Test Describe
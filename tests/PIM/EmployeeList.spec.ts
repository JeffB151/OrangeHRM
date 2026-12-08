import { test, expect } from '../../fixtures';
import { fakerEN } from '@faker-js/faker';
import { utils } from '../../utils';
import { EmployeeListPage } from '../../pages/PIM/EmployeeListPage';

test.describe('Employee List Group', () => {
    test.describe.configure({ mode: 'serial' });

    test.beforeEach(async ({ employeeList }) => {
        await employeeList.navigate();
    })

    test('Add an Employee', async ({ employeeList }) => {
        const firstName = fakerEN.person.firstName();
        const lastName = fakerEN.person.lastName();
        const username = fakerEN.internet.username();
        const password = fakerEN.internet.password();
        let employeeId;
        
        (await employeeList.getAddButton()).click();
        (await employeeList.getFirstNameField()).fill(firstName);

        await utils.uploadFile(employeeList.page, "Avatar.png");

        const middleNameBool = Math.random() < 0.5;
        if (middleNameBool) {
            const middleName = fakerEN.person.middleName();
            (await employeeList.getMiddleNameField()).fill(middleName);
        }

        (await employeeList.getLastNameField()).fill(lastName);
        employeeId = await (await employeeList.getEmployeeIdField()).inputValue();

        (await employeeList.getCreateLoginDetailsSlider()).click();

        await expect(employeeList.page.getByText('Status')).toBeVisible();
        
        (await employeeList.getUserNameField()).fill(username);

        const enabledStatus = Math.random() < 0.5;
        if (enabledStatus) {
            await (await employeeList.getEnabledRadioButton()).click();
        } else {
            await (await employeeList.getDisabledRadioButton()).click();
        }

        await (await employeeList.getPassworldField()).fill(password);
        await (await employeeList.getPasswordConfirmField()).fill(password);

        await utils.clickSaveButton(employeeList.page);

        // employeeList.page.waitForTimeout(5000);
        // let errorPresent = (await employeeList.getEmployeeIdError()).isVisible();
        // while (errorPresent) {
        //     await (await employeeList.getEmployeeIdField()).clear();
        //     (await employeeList.getEmployeeIdField()).fill((await utils.getRandomNumber(1000, 9999)).toString());
        //     employeeId = await (await employeeList.getEmployeeIdField()).inputValue();
        //     await utils.clickSaveButton(employeeList.page);
        //     await employeeList.page.waitForTimeout(2000);
        //     errorPresent = (await employeeList.getEmployeeIdError()).isVisible();
            

        // }

        await expect(employeeList.page.getByText('Marital Status')).toBeVisible({ timeout: 15000 });

        //Go back to Employee Search page:
        await employeeList.navigate();

        // Search for created employee by Employee ID:
        (await employeeList.getEmployeeIdSearchField()).fill(employeeId);

        await utils.clickSearchButton(employeeList.page);

        const row = await employeeList.getCreatedRow(employeeId);
        await expect(row).toBeVisible();
        await expect(row).toContainText(employeeId);



    });

}); //End 'Employee List Group'Test Describe
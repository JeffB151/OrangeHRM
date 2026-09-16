import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../../utils';

export class StructurePage {
    readonly page: Page;

    readonly firstDropdownExandArrow: Locator;
    readonly unitIdField: Locator;
    readonly nameField: Locator;
    readonly descriptionField: Locator;
    readonly editOrganizationText: Locator;
    readonly firstPlusIcon: Locator;
    readonly firstDownArrow: Locator;
    readonly firstChildEditButton: Locator;
    readonly firstChildDeleteButton: Locator;
    readonly popupDeleteconfirmButton: Locator;
    readonly firstChildOrgName: Locator;
    readonly firstParentOrgName: Locator;
    readonly firstParentDeleteButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.firstDropdownExandArrow = page.locator('span.oxd-tree-node-toggle .bi-chevron-down')
        this.unitIdField = page.getByRole('textbox').nth(1);
        this.nameField = page.getByRole('textbox').nth(2);
        this.descriptionField = page.getByRole('textbox').nth(3);
        this.editOrganizationText = page.getByText('Edit Organization Unit');
        this.firstPlusIcon = page.locator('.bi-plus').nth(1);
        this.firstDownArrow = page.locator('.--parent.oxd-tree-node-wrapper i.bi-chevron-down').first();
        this.firstChildEditButton = page.locator("xpath=((//*[@class='oxd-tree-node-child'])[2]//i[contains(@class, 'bi-pencil')])[1]")
        this.firstChildDeleteButton = page.locator("xpath=((//*[@class='oxd-tree-node-child'])[2]//i[contains(@class, 'bi-trash')])[1]")
        this.popupDeleteconfirmButton = page.getByRole('button', { name: 'Yes, Delete' });
        this.firstChildOrgName = page.locator("xpath=((//*[@class='oxd-tree-node-child'])[2]//div[@class='org-name'])[1]");
        this.firstParentOrgName = page.locator('.org-name').first();
        this.firstParentDeleteButton = page.locator('.bi-trash-fill').first();
    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/viewCompanyStructure');
    }

    async clickFirstDropdownExandArrow(): Promise<void> {
        await this.firstDropdownExandArrow.click();
    }

    async fillUnitIdField(unitId: string): Promise<void> {
        await this.unitIdField.fill(unitId);
    }

    async clearUnitIdField(): Promise<void> {
        await this.unitIdField.clear();
    }

    async fillNameField(name: string): Promise<void> {
        await this.nameField.fill(name);
    }

    async fillDescriptionField(desc: string): Promise<void> {
        await this.descriptionField.fill(desc);
    }

    async waitForEditOrgText(): Promise<void> {
        await expect(this.editOrganizationText).toBeVisible();
    }

    async clickFirstPlusIconToAddChildStructure(): Promise<void> {
        await this.firstPlusIcon.click();
    }

    async getFirstDownArrow(): Promise<Locator> {
        return this.firstDownArrow;
    }

    async clickFirstChildEditButton(): Promise<void> {
        await this.firstChildEditButton.click();
    }

    async clickFirstChildDeleteButton(): Promise<void> {
        await this.firstChildDeleteButton.click();
    }

    async clickPopupDeleteConfirmButton(): Promise<void> {
        await this.popupDeleteconfirmButton.click();
    }

    async getFirstChildOrgName(): Promise<string> {
        return await this.firstChildOrgName.textContent() ?? "";
    }

    async getFirstParentOrgName(): Promise<string> {
        return await this.firstParentOrgName.textContent() ?? "";
    }
    
    async clickFirstParentDeleteButton(): Promise<void> {
        await this.firstParentDeleteButton.click();
    }

}
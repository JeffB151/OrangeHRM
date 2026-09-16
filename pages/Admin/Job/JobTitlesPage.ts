import { Page, Locator, expect } from '@playwright/test';
import { utils } from '../../../utils';

export class JobTitlesPage {
    readonly page: Page;

    readonly jobTitleField: Locator;
    readonly jobDescriptionField: Locator;
    readonly browseButton: Locator;
    readonly noteField: Locator;
    readonly saveButton: Locator;
    readonly savedRow: Locator;


    constructor(page: Page) {
        this.page = page;
        this.jobTitleField = page.getByRole('textbox').nth(1)
        this.jobDescriptionField = page.getByPlaceholder('Type description here')
        this.browseButton = page.getByText('Browse', { exact: true })
        this.noteField = page.getByRole('textbox', { name: 'Add note' })
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.savedRow = page.locator('.oxd-table-row')
    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/viewJobTitleList');
    }

    async enterJobTitle(jobTitle: string) {
        await this.jobTitleField.fill(jobTitle);
    }

    async clearJobTitle() {
        console.log(await this.jobTitleField.inputValue());
        await this.jobTitleField.clear();
        console.log(await this.jobTitleField.inputValue());
    }

    async enterJobDescription(jobDescription: string) {
        await this.jobDescriptionField.fill(jobDescription);
    }

    async clearJobDescription() {
        await this.jobDescriptionField.clear();
    }

    async getJobDescriptionInTable(newJobDescription: string): Promise<string | null> {
        const jobDescriptionCell = this.page.locator('.oxd-table-row').filter({
            hasText: newJobDescription,
        });
        const isVisible = await jobDescriptionCell.isVisible();
        return isVisible ? await jobDescriptionCell.textContent() : null;
    }

    async browseButtonVisible(): Promise<boolean> {
        return await this.browseButton.isVisible();
    }

    async clearNote() {
        await this.noteField.clear();
    }

    async clickSave() {
        await this.saveButton.click();
        await this.page.waitForURL(/viewJobTitleList/);

        await expect(
            this.page.getByText(/Records?\s+Found/)
        ).toBeVisible({ timeout: 15000 });
    }

    async getSavedRow(jobTitle: string): Promise<Locator> {
        return this.savedRow.filter({ hasText: `${jobTitle}` })
    }

    async handleExistingAttachment(): Promise<string> {
        const options = [
            { label: 'Keep Current', value: 'keepCurrent' },
            { label: 'Delete Current', value: 'deleteCurrent' },
            { label: 'Replace Current', value: 'replaceCurrent' },
        ];

        const option = options[Math.floor(Math.random() * options.length)];

        console.log(`Selected attachment option: ${option.label}`);

        await this.page
            .locator('label')
            .filter({ hasText: option.label })
            .click();

        if (option.value === 'replaceCurrent') {
            await utils.uploadFile(this.page, 'testFile2.pdf');
        }

        return option.label;
    }



}
import { Locator, Page, expect } from '@playwright/test'


export class utils {

    static async getTextExact(page: Page, desiredText: string): Promise<Locator> {
        return page.getByText(desiredText, { exact: true })
    }

    static async getTextContains(page: Page, containedText: string): Promise<Locator> {
        return page.getByText(containedText)
    }

    static async waitForTextExact(page: Page, exactText: string, timeOutMilliseconds: number) {
        return page.waitForSelector(`text=${exactText}`, { timeout: timeOutMilliseconds })
    }

    static async isElementPresent(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    static locateByDomAttribute(page: Page, desiredAttribute: string) {
        return page.locator(`[name="${desiredAttribute}"]`);
    }


    static async selectRandomDropdownOption(
        page: Page,
        label: string,
        optionsToIgnore: string[] = ['-- Select --']
    ): Promise<string> {

        const dropdown = page
            .locator(`label:has-text("${label}")`)
            .locator('xpath=ancestor::div[contains(@class,"oxd-input-group")]')
            .locator('.oxd-select-text');
        await dropdown.click();

        const options = page.locator('.oxd-select-dropdown [role="option"]');
        await expect(options.first()).toBeVisible();

        const texts = await options.allTextContents();

        // Remove placeholders
        const validOptions = texts
            .map(t => t.trim())
            .filter(t => !optionsToIgnore.includes(t));

        if (validOptions.length === 0) {
            throw new Error(`No valid options found for dropdown "${label}"`);
        }

        const randomOption =
            validOptions[Math.floor(Math.random() * validOptions.length)];

        await options.filter({ hasText: randomOption }).first().click();
        return randomOption;
    }

    static async selectDropdownOption(
        page: Page,
        menuLabelText: string,
        targetValue: string
    ): Promise<string> {

        const dropdown = page
            .locator(`label:has-text("${menuLabelText}")`)
            .locator('xpath=ancestor::div[contains(@class,"oxd-input-group")]')
            .locator('.oxd-select-text');

        await dropdown.click();

        const option = page
            .locator('.oxd-select-dropdown [role="option"]')
            .filter({ hasText: targetValue });

        await expect(option).toBeVisible();
        await option.click();

        return targetValue;
    }

    static passwordGenerator(length: number): string {
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const special = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

        const all = lowercase + uppercase + numbers + special;

        const password = [
            lowercase[Math.floor(Math.random() * lowercase.length)],
            uppercase[Math.floor(Math.random() * uppercase.length)],
            numbers[Math.floor(Math.random() * numbers.length)],
            special[Math.floor(Math.random() * special.length)],
        ];

        while (password.length < length) {
            password.push(all[Math.floor(Math.random() * all.length)]);
        }

        // Shuffle so the first four characters aren't always predictable
        for (let i = password.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [password[i], password[j]] = [password[j], password[i]];
        }

        return password.join('');
    }

    static async uploadFile(page: Page, fileName: string): Promise<void> {
        const fileInput = page.locator('input[type="file"]');
        await fileInput.setInputFiles(`files/UploadFiles/${fileName}`);
    }

    static async getRandomNumber(min: number, max: number): Promise<number> {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static async clickSaveButton(page: Page): Promise<void> {
        await page.getByText('Save', { exact: true }).click();
    }

    static async clickAddButton(page: Page): Promise<void> {
        await page.getByText('Add', { exact: true }).click();
    }

    static async clickSearchButton(page: Page): Promise<void> {
        page.getByText('Search', { exact: true }).click();
    }

    static async successToastMsg(page: Page): Promise<void> {
        await expect(page.locator('div.oxd-toast.oxd-toast--success.oxd-toast-container--toast:visible')).toBeVisible({ timeout: 15000 });
    }



}
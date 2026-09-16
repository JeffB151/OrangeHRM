import { Page, Locator, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class WorkShiftsPage {
    readonly page: Page;

    readonly shiftNameField: Locator;
    readonly timeField: Locator;
    readonly durationPerDayLabel: Locator;
    readonly employeeNameAutoSuggest: Locator;
    readonly saveButton: Locator;
    readonly workShiftRow: Locator;


    constructor(page: Page) {
        this.page = page;
        this.shiftNameField = page.getByRole('textbox').nth(1)
        this.timeField = page.getByRole('textbox', { name: 'hh:mm' })
        this.durationPerDayLabel = page.locator('.orangehrm-workshift-duration')
        this.employeeNameAutoSuggest = page.getByRole('textbox').nth(4)
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.workShiftRow = page.locator('.oxd-table-row')

    }

    async navigate(): Promise<void> {
        await this.page.goto('/web/index.php/admin/workShift');
    }

    async enterShiftNameField(workShiftName: string): Promise<void> {
        await this.shiftNameField.clear();
        await this.shiftNameField.fill(workShiftName);
    }

    async enterFromTime(startTime: string): Promise<void> {
        await this.timeField.first().clear();
        await this.timeField.first().fill(startTime);
    }

    async enterToTime(endTime: string): Promise<void> {
        await this.timeField.last().clear();
        await this.timeField.last().fill(endTime);
    }

    async DurationPerDayValue(): Promise<string> {
        return (await this.durationPerDayLabel.textContent())?.trim() ?? '';
    }

    async EnterEmployeeName(firstLetterOfName: string): Promise<string> {
        await this.employeeNameAutoSuggest.fill(firstLetterOfName);
        const options = this.page.locator(".oxd-autocomplete-option");
        await expect(options.first()).toBeVisible();
        await expect(options.first()).not.toHaveText(/Searching/i);

        const employeeName =
            (await options.first().textContent())?.trim() ?? "";

        await options.first().click();
        return employeeName;
    }

    async clickSaveButton() {
        await this.saveButton.click();
        await this.page.waitForLoadState('domcontentloaded');

        await expect(
            this.page.getByText(/Records?\s+Found/)
        ).toBeVisible({ timeout: 10000 });
    }

    async getWorkShiftRow(workShiftName: string): Promise<Locator> {
        return this.workShiftRow.filter({ hasText: `${workShiftName}` })
    }

    async generateWorkShift() {
        const startHour = faker.number.int({ min: 6, max: 11 });
        const startMinute = faker.helpers.arrayElement([0, 30]);

        const startTotalMinutes = startHour * 60 + startMinute;

        const durationMinutes =
            faker.number.int({ min: 8, max: 20 }) * 30;

        const endTotalMinutes = startTotalMinutes + durationMinutes;

        return {
            startTime: this.formatTime(startTotalMinutes),
            endTime: this.formatTime(endTotalMinutes),
            durationHours: durationMinutes / 60
        };
    }

    private formatTime(totalMinutes: number): string {
        const minutesInDay = 24 * 60;
        totalMinutes %= minutesInDay;

        let hour = Math.floor(totalMinutes / 60);
        const minute = totalMinutes % 60;

        const period = hour >= 12 ? 'PM' : 'AM';

        hour %= 12;
        if (hour === 0) hour = 12;

        return `${hour.toString().padStart(2, '0')}:${minute
            .toString()
            .padStart(2, '0')} ${period}`;
    }




}
import { test as base } from '@playwright/test';
import { AddUserPage } from './pages/Admin/UserManagement/UsersPage';
import { JobTitlesPage } from './pages/Admin/Job/JobTitlesPage';
import { PayGradesPage } from './pages/Admin/Job/PayGradesPage';
import { EmploymentStatusPage } from './pages/Admin/Job/EmploymentStatusPage'
import { JobCategoriesPage } from './pages/Admin/Job/JobCategoriesPage';
import { WorkShiftsPage } from './pages/Admin/Job/WorkShiftsPage';
import { GeneralInformationPage } from './pages/Admin/Organization/GeneralInformationPage';
import { LocationsPage } from './pages/Admin/Organization/LocationsPage';
import { StructurePage } from './pages/Admin/Organization/StructurePage';
import { EmployeeListPage } from './pages/PIM/EmployeeListPage';


type MyFixtures = {
    userPage: AddUserPage;
    jobTitlesPage: JobTitlesPage;
    payGradesPage: PayGradesPage;
    employmentStatusPage: EmploymentStatusPage;
    jobCategoriesPage: JobCategoriesPage;
    workShiftsPage: WorkShiftsPage;
    genInfoPage: GeneralInformationPage;
    locationsPage: LocationsPage;
    structurePage: StructurePage;
    employeeList: EmployeeListPage;

};


export const test = base.extend<MyFixtures>({
    userPage: async ({ page }, use) => {
        await use(new AddUserPage(page));
    },
    jobTitlesPage: async ({ page }, use) => {
        await use(new JobTitlesPage(page));
    },
    payGradesPage: async ({ page }, use) => {
        await use(new PayGradesPage(page));
    },
    employmentStatusPage: async ({ page }, use) => {
        await use(new EmploymentStatusPage(page));
    },
    jobCategoriesPage: async ({ page }, use) => {
        await use(new JobCategoriesPage(page));
    },
    workShiftsPage: async ({ page }, use) => {
        await use(new WorkShiftsPage(page));
    },
    genInfoPage: async ({ page }, use) => {
        await use(new GeneralInformationPage(page))
    },
    locationsPage: async ({ page }, use) => {
        await use(new LocationsPage(page))
    },
    structurePage: async ({ page }, use) => {
        await use(new StructurePage(page))
    },
    employeeList: async ({ page }, use) => {
        await use(new EmployeeListPage(page))
    }

});

export { expect } from '@playwright/test';

const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');


exports.homePage = class homePage {
    constructor(page) {
        this.page = page;
        this.pending = page.getByText('รอดำเนินการ');
        this.confirmed = page.getByText('อนุมัติแล้ว');
        this.rejected = page.getByText('ปฏิเสธ');
        this.iconPencil = page.getByRole('row', { name: 'ID: 175' }).getByRole('button');
        // this.buttonLogOut = page.locator('app-nav-bar i').nth(2);
        // this.dropdownLogout = page.locator('xpath=/html/body/app-root/app-layout-main/div/div/app-nav-bar/div/div[3]/div[3]')
    }

    async goToConfirmedTab() {
        await this.confirmed.click();
    }

    async clickPencil() {
        await this.iconPencil.click();
    }

    async adminLogout() {
        await this.dropdownLogout.click();
        await this.buttonLogOut.click();
    }
};

const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');


exports.homePage = class homePage {
    constructor(Page) {
        this.page = page;
        this.pending = page.locator('xpath=//label[text()="รอดำเนินการ"]');
        this.confirmed = page.locator('xpath=//label[text()="อนุมัติแล้ว"]');
        this.rejected = page.locator('xpath=//label[text()="ปฏิเสธ"]');
        this.iconPencil = getByRole('row', { name: 'ID: 175 Remember R4 100/226' }).getByRole('button');
        this.buttonLogOut = page.locator('app-nav-bar i').nth(2);
    }

    async goToConfirmedTab() {
        await this.confirmed.click();

    }
    async clickPencil() {
        await this.iconPencil.click();

    }
    async LogOut() {
        await this.buttonLogOut.click();
    }
};

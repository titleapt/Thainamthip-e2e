const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');


exports.homePage = class homePage {
    constructor(page) {
        this.page = page;
        this.pending = page.getByText('รอดำเนินการ');
        this.confirmed = page.getByText('อนุมัติแล้ว');
        this.rejected = page.getByText('ปฏิเสธ');
        this.iconPencilRow1 = page.locator("//html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/button[1]/img");
        this.iconPencilRow2 = page.locator("//html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[2]/td[6]/div/button[1]/img");
        this.iconPencilRow3 = page.locator("//html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[3]/td[6]/div/button[1]/img");
        this.iconPencilRow4 = page.locator("//html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[4]/td[6]/div/button[1]/img");
        this.iconPencilRow5 = page.locator("//html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[5]/td[6]/div/button[1]/img");


    }

    async goToConfirmedTab() {
        await this.confirmed.click();
    }

    async clickPencilRow1() {
        await this.iconPencilRow1.click();
        await this.page.waitForTimeout(2000);
    }

    async clickPencilRow2() {
        await this.iconPencilRow2.click();
        await this.page.waitForTimeout(2000);
    }

    async clickPencilRow3() {
        await this.iconPencilRow3.click();
        await this.page.waitForTimeout(2000);
    }

    async clickPencilRow4() {
        await this.iconPencilRow4.click();
        await this.page.waitForTimeout(2000);
    }

    async clickPencilRow5() {
        await this.iconPencilRow5.click();
        await this.page.waitForTimeout(2000);
    }
};

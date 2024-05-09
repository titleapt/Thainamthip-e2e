const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

exports.TNTLoginPage = class TNTLoginPage {
    constructor(page) {
        this.page = page;
        this.textTitlePageName = page.getByText('เข้าสู่ระบบ');
        this.fieldUsername = page.locator('id=username');
        this.fieldPassword = page.locator('id=password');
        this.buttonLogIn = page.locator('//*[@id="kc-form-login"]/div/div/div[3]/div/button');
    }

    async gotoLoginAdminPage() {
        await this.page.goto('https://admin.aura-dev.site/',{ timeout: 60000 });
        await expect(this.textTitlePageName).toBeVisible();
     
    }

    async gotoLoginRetailerPage() {
        await this.page.goto('https://retailer.aura-dev.site/');
    }
    async gotoLoginStockistPage() {
        await this.page.goto('https://stockist.aura-dev.site/');

    }

    async loginAdminPage(username, password) {
        await expect(this.fieldUsername).toBeVisible();
        await this.fieldUsername.fill(username);
        await this.fieldPassword.fill(password);
        await this.buttonLogIn.click();
    }

}


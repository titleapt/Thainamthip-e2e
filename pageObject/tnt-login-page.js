const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

exports.TNTLoginPage = class TNTLoginPage {
    constructor(page) {
        this.page = page;
        this.textTitlePageName = page.getByText('Aura');
        this.fieldUsername = page.locator('id=username');
        this.fieldPassword = page.locator('id=password');
        this.buttonLogIn = page.getByRole('button', { name: 'เข้าสู่ระบบ' });
    }

    async gotoLoginAdminPage() {
        await this.page.goto('https://tnt-admin-dev.odd.works/auth',{ timeout: 60000 });
        await this.page.locator('#kc-current-locale-link').click();
        await this.page.getByRole('link', { name: 'ไทย' }).click();
        await expect(this.textTitlePageName).toBeVisible();
     
    }

    async gotoLoginRetailerPage() {
        await this.page.goto('https://tnt-retailer-dev.odd.works/');
        // await expect(this.aura).toBeVisible();
    }
    async gotoLoginStockistPage() {
        await this.page.goto('https://tnt-stockist-dev.odd.works/');

        // await expect(this.aura).toBeVisible();
    }

    async loginAdminPage(username, password) {
        await expect(this.fieldUsername).toBeVisible();
        await this.fieldUsername.fill(username);
        await this.fieldPassword.fill(password);
        await this.buttonLogIn.click();
    }

}


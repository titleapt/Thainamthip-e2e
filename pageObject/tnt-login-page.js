const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

exports.TNTLoginPage = class TNTLoginPage {
    constructor(page) {
        this.page = page;
        this.textTitlePageName = page.getByText('Aura');
        this.fieldUsername = page.locator('id=username');
        this.fieldPassword = page.locator('id=password');
        this.buttonLogIn = page.getByRole('button', { name: 'Sign In' });
        // this.dropLang = page.getByRole('list').getByRole('link', { name: 'ไทย' });
        this.dropLang = page.locator('#kc-current-locale-link');
        this.selectLang = page.getByRole('link', { name: 'English' });
    }

    async gotoLoginAdminPage() {
        await this.page.goto('https://tnt-admin-dev.odd.works/auth');
        await expect(this.textTitlePageName).toBeVisible();
        // await this.dropLang.click();
        // await this.selectLang.click();
        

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


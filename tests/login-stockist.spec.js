const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json');

test.describe('สามารถ loginAdminPage ได้สำเร็จ', async () => {
    test('เข้าสู่ระบบหน้า AURA', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);      
        await page.locator(`//html[1]/body[1]/app-root[1]/app-layout-main[1]/div[1]/div[1]/div[1]/app-list[1]/div[2]/div[2]/app-datatable[1]/div[1]/table[1]/tbody[1]/tr[7]/td[6]/div[1]/button[1]/i[1]`).click();
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
        await page.locator(`//input[@name='name']`).fill('test');
    });

});
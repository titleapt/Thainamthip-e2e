const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json');

test.describe('สามารถ loginAdminPage ได้สำเร็จ', async () => {
    test('เข้าสู่ระบบหน้า AURA', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
        await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
        await page.getByPlaceholder('ค้นหา').click();
        const getTextPlaceholder = await page.locator('input[placeholder="ค้นหา"]').getAttribute('placeholder');
        await expect(getTextPlaceholder).toEqual('ค้นหา');
    });

});
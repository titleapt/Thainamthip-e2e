const { test } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json');

test.describe('สามารถ loginAdminPage ได้สำเร็จ', async () => {
    test('เข้าสู่ระบบหน้า AURA', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    });
});
import { test, expect } from '@playwright/test';
import TNTLoginPage from '../../pageObject/tnt-login-page';
import DashboardPage from '../../pageObject/stockist/admin-stockist-dashboard-page';
import users from '../../data-test/data.json';

test.beforeEach(async ({ page }) => {
    const login = new TNTLoginPage(page);
    await login.gotoLoginAdminPage();
    await login.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-stockist-dev.odd.works/stockist");
})

test.describe('สามารถเพิ่มร้านค้าส่งได้สำเร็จ', async () => {
    test('เพิ่มร้านค้าส่ง', async ({ page }) => {
        const dashboard = new DashboardPage(page);
        await dashboard.gotoAddingStockistPage();
    });
})

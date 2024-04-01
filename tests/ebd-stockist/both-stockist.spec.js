const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require('../../data-test/data.json');

test("ไปหน้าแก้ไขข้อมูลร้านค้าด้วยไอคอนดินสอแก้ไข", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    await adminLogin.gotoLoginAdminPage();
    await adminLogin.loginAdminPage(users.adminEBD.username,users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
    await page.getByText('ทั้งหมด').click();
    await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/i[1]`).click();
    await page.locator(`//button[text()='ข้อมูลร้านค้า']`).click()
    await page.locator(`[id="flexSwitchCheckChecked"]`).click();
    await page.locator(`[id="email"]`).click();
    await page.locator(`[id="email"]`).fill('abcd@email.com');
    
    await page.pause();
});


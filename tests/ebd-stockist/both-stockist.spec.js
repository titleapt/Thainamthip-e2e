const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require("../../data-test/data.json");

test.describe("ตรวจสอบการทำหน้าข้อมูลร้านค้าของผู้ใช้งาน", async () => {
  test.beforeEach("ไปหน้าแก้ไขข้อมูลร้านค้าด้วยไอคอนดินสอแก้ไข",async ({ page }) => {
      const adminLogin = new TNTLoginPage(page);
      await adminLogin.gotoLoginAdminPage();
      await page.locator("#kc-current-locale-link").click();
      await page.getByRole("link", { name: "ไทย" }).click();
      await adminLogin.loginAdminPage(
        users.adminEBD.username,
        users.adminEBD.password
      );
      await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
      await page.getByText("ทั้งหมด").click();
      await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/i[1]`).click();
      await page.locator(`//button[text()='ข้อมูลร้านค้า']`).click();
    }
  );
  test("กรณีกดใช้งาน toggle ให้เปิดการใช้งาน", async ({ page }) => {
    await page.locator(`[id="flexSwitchCheckChecked"]`).click();
  });

  test("แก้ไข email ของร้านค้า", async ({ page }) => {
    //await page.locator(`[id="email"]`).click();
    await page.locator(`[id="email"]`).fill("1abcd@email.com");
  });

  test("แก้ไข Logo ของร้านค้า", async ({ page }) => {  
    test.slow(100000);
    const hasDeleteButton = await page.locator(`//div[@class='del']//img[1]`).isVisible();
        await page.waitForTimeout(1000);
        if (hasDeleteButton) {
            await page.locator(`//div[@class='del']//img[1]`).click();
            await page.locator(`//button[text()='ลบ']`).click();
            await expect(page).locator(`//div[@class='del']//img[1]`).not.toBeVisible();
        }
        const filePath = '../../../data-test/image1.png';
        await page.setInputFiles('input[type=file]', filePath);
        await page.pause();
    })

    test("เลือกธนาคาร", async ({ page }) => {
        await page.getByTitle('Clear all').first().click();
        await page.locator('.ng-arrow-wrapper').first().click();
        await page.getByRole('option', { name: 'ธนาคารทหารไทยธนชาต'}).click();
    })


});

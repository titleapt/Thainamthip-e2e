const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require("../../data-test/data.json");
const { TNTDashboardPage } = require("../../pageObject/tnt-dashboard-page");
const { TNTuploadfilePage } = require("../../pageObject/tnt-upload-file-ebd");
const { TNTEditPage } = require("../../pageObject/tnt-edit-page");




test.beforeEach('เข้าสู่ระบบด้วย eBD ได้สำเร็จ', async ({ page }) => {
    const login = new TNTLoginPage(page);

    await login.gotoLoginAdminPage();
    await login.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
});

test.describe('ผู้ใช้งานต้องการแก้ไขเอกสารร้านค้า', async () => {
    test('กรณีผู้ใช้งานแก้ไขเอกสารร้านค้าได้สำเร็จ', async ({ page }) => {
        const DocumentStockist = new TNTuploadfilePage(page);
        const DashboardStockist = new TNTDashboardPage(page);
        const DocumentStockistbutton = new TNTEditPage(page);
        
    
        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            await page.locator(`(//div[@class='tab-section']//div)[1]`).click();
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
            await page.waitForTimeout(500);
            await DashboardStockist.gotoStockistPageByEditBtn();
            await DocumentStockist.clickDocumenttab();
        });
        await test.step('แนบบัตรประจำตัวประชาชน (ด้านหน้า)', async () => {
            await DocumentStockist.editIDcard();
        });
        await test.step('กดปุ่มบันทึก', async () => {
            await page.waitForTimeout(1000);
            await DocumentStockistbutton.buttonSaveedit();
        });
        
    });

});
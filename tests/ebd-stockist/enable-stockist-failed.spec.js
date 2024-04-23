const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require("../../data-test/data.json");
const { TNTEditPage } = require("../../pageObject/tnt-edit-page");
const { TNTDashboardPage } = require("../../pageObject/tnt-dashboard-page");
const { TNTErrormessage } = require("../../pageObject/tnt-eBD-failed");


const dataInformation = {
    shopName: 'ร้านนี้รวย555',
    registeredName: 'ร้านนี้รวย',
    taxId: '1-1111-11111-11-1',
    firstName: '',
    lastName: 'มาเร็ว',
    phoneNumber: '080-0000000',
    bankAccountName: 'มารวย',
    bank: 'ธนาคารกรุงไทย',
    bankAccountNo: '1110001111',
}
const dataShopAddress = {
    shopPostCode: '',
    shopSubdistrict: 'ดินแดง',
    shopAddress: '11111',
}
const dataBillingAddress = {
    billngPostcode: '10400',
    billngSubdistrict: 'ดินแดง',
    billingAddress: '11111',
}
test.beforeEach('เข้าสู่ระบบด้วย eBD ได้สำเร็จ', async ({ page }) => {
    const login = new TNTLoginPage(page);

    await login.gotoLoginAdminPage();
    await login.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
});

test.describe('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่งไม่สำเร็จ', async () => {
    test('กรณีผู้ใช้งานกรอกข้อมูลผู้ลงทะเบียนที่จำเป็น(*)ไม่ครบถ้วน', async ({ page }) => {
        const InformationStockist = new TNTEditPage(page);
        const DashboardStockist = new TNTDashboardPage(page);
        const CheckErrorMessage = new TNTErrormessage(page);
        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            await page.locator(`(//div[@class='tab-section']//div)[1]`).click();
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
            await page.waitForTimeout(500);
            await DashboardStockist.gotoStockistPageByEditBtn();
        });
        await test.step('กดปุ่มบันทึก', async () => {
            const clickSaveButton = new TNTEditPage(page);
            await page.waitForTimeout(1000);
            await clickSaveButton.buttonSaveedit();
        });
        await test.step('เช็คข้อมูลผู้ลงทะเบียนที่จำเป็นที่ยังไม่กรอก', async () => {
            await expect(page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[1]/app-input/div/div')).toBeVisible();
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[3]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[1]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[2]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[3]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[1]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[2]/app-select/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[3]/app-input/div/div'
        })
        await test.steo('เช็คข้อมูลเลขะจำตัวผู้เสียภาษีกรณีกรอกไม่ครบ 13 ตัว',async () => {
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[3]/app-input/div/div'
            
        });
        await test.step('เช็คข้อมูลที่ตั้งร้านค้าที่จำเป็นที่ยังไม่กรอก',async () => {
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[1]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[2]/app-select/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[3]/app-input/div/div'
            '//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[4]/app-input/div/div'
        });
    });
});

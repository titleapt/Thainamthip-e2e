const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require("../../data-test/data.json");
const { TNTEditPage } = require("../../pageObject/tnt-edit-page");
const { TNTDashboardPage } = require("../../pageObject/tnt-dashboard-page");
const { TNTErrormessage } = require("../../pageObject/tnt-eBD-failed");


const dataInformation = {
    shopName: '',
    registeredName: '',
    taxId: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    bankAccountName: '',
    bank: '',
    bankAccountNo: '',
}
const dataShopAddress = {
    shopPostCode: '',
    shopSubdistrict: '',
    shopAddress: '',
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
        const clickSaveButton = new TNTEditPage(page);
        const shopAddressStockist = new TNTEditPage(page);
        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            await page.locator(`(//div[@class='tab-section']//div)[3]`).click();
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
            await page.waitForTimeout(500);
            await DashboardStockist.gotoStockistPageByEditBtn();
        });
        await test.step('แก้ไขข้อมูลผู้ลงทะเบียน', async () => {
            await InformationStockist.editStoreName(dataInformation.shopName);
            await InformationStockist.editRegisteredName(dataInformation.registeredName);
            await InformationStockist.editTaxID(dataInformation.taxId);
            await InformationStockist.editFirstNameAndLastName(dataInformation.firstName, dataInformation.lastName);
            await InformationStockist.editMobilePhoneNo(dataInformation.phoneNumber);
            await InformationStockist.editBankAccountName(dataInformation.bankAccountName);
            await CheckErrorMessage.clearDropdownButton();
            await InformationStockist.editBankAccountNo(dataInformation.bankAccountNo);
        });
        await test.step('แก้ไขที่ตั้งร้านค้า', async () => {
            await shopAddressStockist.editPostCode(dataShopAddress.shopPostCode);
            await shopAddressStockist.editAddress(dataShopAddress.shopAddress);
            await page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[5]/div[2]/div[1]/div/input').check();
        });
        await test.step('กดปุ่มบันทึก', async () => {
            await clickSaveButton.buttonSaveedit();
        });
        await test.step('เช็คข้อมูลผู้ลงทะเบียนที่จำเป็นที่ยังไม่กรอก', async () => {
            await CheckErrorMessage.errormessageInformation_shopName('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_taxID('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_firstName('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_lastName('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_phoneNumber('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_bankAccountName('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_bank('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageInformation_bankAccountNo('กรุณากรอกข้อมูล');
        })
        await test.step('เช็คข้อมูลที่ตั้งร้านค้าที่จำเป็นที่ยังไม่กรอก',async () => {
            await CheckErrorMessage.errormessageShopAddres_shopPostCode('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_shopSubdistrict('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_shopDistrict('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_shopProvince('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_shopAddress('กรุณากรอกข้อมูล');
        });
        await test.step('',async () => {
            await CheckErrorMessage.errormessageShopAddres_billingPostCode('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_billingSubdistrict('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_billingDistrict('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_billingProvince('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageShopAddres_billingAddress('กรุณากรอกข้อมูล');
        });
        await test.step('เช็คข้อมูลเลขะจำตัวผู้เสียภาษีกรณีกรอกไม่ครบ 13 ตัว',async () => {
            await InformationStockist.editMobilePhoneNo('080');
            await clickSaveButton.buttonSaveedit();
            await CheckErrorMessage.errormessageInformation_phoneNumber('จำนวนขั้นต่ำ 10 ตัว');
        });
        await test.step('เช็คข้อมูลเลขะจำตัวผู้เสียภาษีกรณีกรอกไม่ครบ 13 ตัว',async () => {
            await InformationStockist.editTaxID('1-11');
            await clickSaveButton.buttonSaveedit();
            await CheckErrorMessage.errormessageInformation_taxID('จำนวนขั้นต่ำ 13 ตัว');
        });
    });
});
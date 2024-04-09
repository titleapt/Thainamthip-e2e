const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require("../../data-test/data.json");
const { TNTEditPage } = require("../../pageObject/tnt-edit-page");

const dataInformation = {
    shopName: 'ร้านนี้รวย',
    registeredName: 'ร้านนี้รวย',
    taxId: '1-1111-11111-11-1',
    firstName: 'มารวย',
    lastName: 'มาเร็ว',
    phoneNumber: '080-0000000',
    bankAccountName: 'มารวย',
    bank: 'ธนาคารกสิกรไทย',
    bankAccountNo: '1110001111',
}
const dataShopAddress = {
    shopPostCode: '10400',
    shopSubdistrict: 'สามเสนใน',
    shopAddress: '11111',
}
const dataBillingAddress = {
    billngPostcode: '10400',
    billngSubdistrict: 'สามเสนใน',
    billingAddress: '11111',
}
test.beforeEach('เข้าสู่ระบบด้วย eBD ได้สำเร็จ', async ({ page }) => {
    const login = new TNTLoginPage(page);

    await login.gotoLoginAdminPage();
    await page.locator('#kc-current-locale-link').click();
    await page.getByRole('link', { name: 'ไทย' }).click();
    await login.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
});

test.describe('ผู้ใช้งานสามารถแก้ไขข้อมูลร้านค้าส่งได้สำเร็จ', async () => {
    test('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่ง', async ({ page }) => {
        const InformationStockist = new TNTEditPage(page);
        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            await page.locator(`(//div[@class='tab-section']//div)[1]`).click();
            await page.waitForTimeout(500);
            await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[6]/td[8]/div[1]/button[1]/img[1]`).click();
        });

        await test.step("แก้ไขข้อมูลการสร้างบัญชี Aura", async () => {
            const element = page.locator('//div[@class=\'del\']//img[1]');

            if (await element.isVisible()) {
                await page.locator(`//div[@class=\'del\']//img[1]`).click();
                await page.locator(`//button[text()='ลบ']`).click();
                const filePath = './../../data-test/upload-file.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(3000);
            } else {
                const filePath = './../../data-test/upload-file.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(2000);
            }
        });

        await test.step('แก้ไขข้อมูลผู้ลงทะเบียน', async () => {
            await InformationStockist.editStoreName(dataInformation.shopName);
            await InformationStockist.editRegisteredName(dataInformation.registeredName);
            await InformationStockist.editTaxID(dataInformation.taxId);
            await InformationStockist.editFirstNameAndLastName(dataInformation.firstName, dataInformation.lastName);
            await InformationStockist.editMobilePhoneNo(dataInformation.phoneNumber);
            await InformationStockist.editBankAccountName(dataInformation.bankAccountName);
            await InformationStockist.editBankServiceProvider(dataInformation.bank);
            await InformationStockist.editBankAccountNo(dataInformation.bankAccountNo);
        });

        await test.step('แก้ไขที่ตั้งร้านค้า', async () => {
            const shopAddressStockist = new TNTEditPage(page);
            await shopAddressStockist.editPostCode(dataShopAddress.shopPostCode);
            await shopAddressStockist.editSubdistrict(dataShopAddress.shopSubdistrict);
            await shopAddressStockist.editAddress(dataShopAddress.shopAddress);
        });
        await test.step('แก้ไขที่อยู่สำหรับการเรียกเก็บเงิน', async () => {
            const billingAddressStockist = new TNTEditPage(page);
            await billingAddressStockist.checkbox(dataBillingAddress.billngPostcode);
            await billingAddressStockist.editbillingPostCode(dataBillingAddress.billngSubdistrict);
            await billingAddressStockist.editbillingAddress(dataBillingAddress.billingAddress);
        });
        await test.step('กดปุ่มบันทึก', async () => {
            const clickSaveButton = new TNTEditPage(page);
            await clickSaveButton.buttonSavesdit();
        });
    });
});

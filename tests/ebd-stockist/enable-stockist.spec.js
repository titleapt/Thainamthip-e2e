const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');
const { TNTEditPage } = require('../../pageObject/tnt-edit-page');


const testData = {
    shopName: 'ร้านนี้รวย',
    registeredName: 'ร้านนี้รวย',
    taxId: '1-1111-11111-11-1',
    firstName: 'มารวย',
    lastName: 'มาเร็ว',
    phoneNumber: '080-0000000',
    bankAccountName: 'มารวย',
    bank: 'ธนาคารกรุงไทย',
    bankAccountNo: '1110001111',
    registrantPostCode: '10400',
    registrantSubdistrict: 'ดินแดง',
    registrantAddress: '11111',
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


    test('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่ง', async () => {
        const editStockist = new TNTEditPage();
        const locator = page.locator(`//div[@class='text-title']//h4[1]`);
        await expect(locator).toContainText('ร้านค้าส่ง');

        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            const locator = page.locator(`//div[@id='stockistName']//label[1]`);
            await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/img[1]`).click();
            //table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/img[1]
            await expect(locator).toContainText('รายละเอียดร้านค้าส่ง');
        });

        await test.step('แก้ไขข้อมูลการสร้างบัญชี Aura', async () => {
            // await page.locator(`//img[@src='assets/icons/SVG/Trash.svg']`).click();
            // await page.locator(`//button[text()='ลบ']`).click();
            const filePath = './../../data-test/upload-file.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(5000);

        });

        await test.step('แก้ไขข้อมูลผู้ลงทะเบียน', async () => {
            await editStockist.editStoreName(testData.shopName);
            await editStockist.registeredName(testData.registeredName);
            await editStockist.editTaxID(testData.taxId);
            await editStockist.editFirstNameAndLastName(testData.firstName, testData.lastName);
            await editStockist.editMobilePhoneNo(testData.phoneNumber);
            await editStockist.editBankAccountName(testData.bankAccountName);
            await editStockist.editBankServiceProvider(testData.bank);
            await editStockist.editBankAccountNo(testData.bankAccountNo);
        });

        await test.step('แก้ไขที่ตั้งร้านค้า', async () => {
            await editStockist.editPostCode(testData.registrantAddress);

            await page.locator('[name=subdistrict]').getByRole('combobox').click();
            await page.getByRole('option', { name: registrantSubdistrict, exact: true }).click();

            await editStockist.editAddress(testData.registrantAddress);
        });
        // await test.step('แก้ไขที่อยู่สำหรับการเรียกเก็บเงิน', async () => {

        // });
    });
});
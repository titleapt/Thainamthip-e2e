const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('/Users/takky.p/Documents/work/thai-nam-thip-e2e/pageObject/tnt-login-page');
const { users } = require('/Users/takky.p/Documents/work/thai-nam-thip-e2e/data-test/data.json');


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
    const locator = page.locator(`//div[@class='text-title']//h4[1]`);

    await login.gotoLoginAdminPage();
    await page.locator('#kc-current-locale-link').click();
    await page.getByRole('link', { name: 'ไทย' }).click();
    await login.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
});

test.describe('ผู้ใช้งานสามารถแก้ไขข้อมูลร้านค้าส่งได้สำเร็จ', async () => {
    await expect(locator).toContainText('ร้านค้าส่ง');

    test('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่ง', async ({ page }) => {
        const locator = page.locator(`//div[@id='stockistName']//label[1]`);

        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/i[1]`).click();
            await expect(locator).toContainText('รายละเอียดร้านค้าส่ง');
        });

        await test.step('แก้ไขข้อมูลการสร้างบัญชี Aura', async () => {
            // await page.locator(`//img[@src='assets/icons/SVG/Trash.svg']`).click();
            // await page.locator(`//button[text()='ลบ']`).click();
            const filePath = './../../data-test/upload-file.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(5000)

        });

        await test.step('แก้ไขข้อมูลผู้ลงทะเบียน', async () => {
            await page.locator('[id=name]').fill(`${shopName}`);
            await expect(page.locator('[id=name]')).toHaveValue(`${shopName}`);

            await page.locator('[id=registeredName]').fill(`${registeredName}`);
            await expect(page.locator('[id=registeredName]')).toHaveValue(`${registeredName}`);

            await page.locator('[id=taxId]').fill(`${taxId}`);
            await expect(page.locator('[id=taxId]')).toHaveValue(`${taxId}`);

            await page.locator('[id=firstName]').fill(`${firstName}`);
            await expect(page.locator('[id=firstName]')).toHaveValue(`${firstName}`);

            await page.locator('[id=lastName]').fill(`${lastName}`);
            await expect(page.locator('[id=lastName]')).toHaveValue(`${lastName}`);

            await page.locator('[id=phoneNumber]').fill(`${phoneNumber}`);
            await expect(page.locator('[id=phoneNumber]')).toHaveValue(`${phoneNumber}`);

            await page.locator('[id=bankAccountName]').fill(`${bankAccountName}`);
            await expect(page.locator('[id=bankAccountName]')).toHaveValue(`${bankAccountName}`);

            await page.locator('[name=code]').getByRole('combobox').click();
            await page.getByRole('option', { name: `${bank}`, exact: true }).click();

            await page.locator('[id=bankAccountNo]').fill(`${bankAccountNo}`);
            await expect(page.locator('[id=bankAccountNo]')).toHaveValue(`${bankAccountNo}`);
        });

        await test.step('แก้ไขที่ตั้งร้านค้า', async () => {
            await page.locator('[id=postCode]').fill(`${registrantPostCode}`);
            await expect(page.locator('[id=postCode]')).toHaveValue(`${registrantPostCode}`);

            await page.locator('[name=subdistrict]').getByRole('combobox').click();
            await page.getByRole('option', { name: `${registrantSubdistrict}`, exact: true }).click();

            // await page.locator('[name=district]').toHaveValue('ดินแดง');

            // await page.locator('[name=province]').getByRole('combobox').click();

            await page.locator('[id=address]').fill(`${registrantAddress}`);
            await expect(page.locator('[id=address]')).toHaveValue(`${registrantAddress}`);
        });
        await test.step('แก้ไขที่อยู่สำหรับการเรียกเก็บเงิน', async () => {
            
        });
    });
});

// await page.locator(`//a[contains(@class,'btn-submit btn')]`).click();
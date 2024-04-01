const { test, expect } = require('@playwright/test');
const { users } = require('../../data-test/data.json');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');

test.describe('สร้างข้อมูลร้านค้า ได้สำเร็จ', async () => {
    test('เพิ่มข้อมูลร้านค้า', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
        await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
        await page.getByRole('link', { name: 'เพิ่มร้านค้าส่ง' }).click();
        // input(add-stockist)
        await page.getByPlaceholder('กรอกอีเมล').click();
        await page.getByPlaceholder('กรอกอีเมล').fill('abcd@email.com');

        await page.locator('div').filter({ hasText: /^เพิ่มไฟล์$/ }).nth(3).click();
        await page.locator('body').setInputFiles('../uploadfile/logo.png');

        await page.waitForTimeout(5000);

        // await page.getByPlaceholder('กรอกชื่อร้านค้า').click();
        // await page.getByPlaceholder('กรอกชื่อร้านค้า').fill('เจริญสุข');
        // await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').click();
        // await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').fill('เจริญสุข');
        // await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').click();
        // await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').fill('1-2313-12313-13-11');
        // await page.getByPlaceholder('กรอกชื่อ', { exact: true }).click();
        // await page.getByPlaceholder('กรอกชื่อ', { exact: true }).fill('มีสุข');
        // await page.getByPlaceholder('กรอกนามสกุล').click();
        // await page.getByPlaceholder('กรอกนามสกุล').fill('ลืมเมือง');
        // await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
        // await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').press('CapsLock');
        // await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').fill('085-6740874');
        // await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').click();
        // await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').fill('มีสุข ลืมเมือง');
        // await page.locator('ng-select').filter({ hasText: 'เลือกธนาคารบัญชีรับเงิน' }).locator('span').first().click();
        // await page.getByRole('option', { name: 'ธนาคารกรุงไทย' }).click();
        // await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').click();
        // await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').press('CapsLock');
        // await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').fill('123131311313');
        // await page.locator('#postCode').click();
        // await page.locator('#postCode').fill('20000');
        // await page.getByRole('combobox').nth(1).click();
        // await page.getByRole('option', { name: 'มะขามหย่ง' }).click();
        // await page.locator('#address').click();
        // await page.locator('#address').fill('458/74');
        // await page.getByRole('checkbox').check();
    });
});
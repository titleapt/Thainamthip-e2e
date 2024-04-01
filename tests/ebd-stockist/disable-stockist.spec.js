const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');

test.describe('ตรวจสอบการใช้งาน Tab Menu ข้อมูลร้านค้า', async () => {
    test('แก้ไขข้อมูลร้านค้าผ่าน Tab Menu ปิดการใช้งาน', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);

        await test.step('ผู้ใช้งานทำการ login ด้วย Role eBD', async () => {
            await adminLogin.gotoLoginAdminPage();
            await page.locator('#kc-current-locale-link').click();
            await page.getByRole('link', { name: 'ไทย' }).click();
            // await page.getByRole('link', { name: 'English' }).click();
            await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);

        });
        await test.step('เลือกร้านค้าที่ต้องการแก้ไขผ่าน Tab Menu ปิดการใช้งาน', async () => {
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
            await page.locator(`(//div[@class='tab-section']//div)[2]`).click();
            await page.waitForTimeout(500);    // รอ 0.5 วินาที
            await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[6]/td[8]/div[1]/button[1]/i[1]`).click();
        })
        await test.step('แก้ไขชื่อร้านค้า', async () => {
            await page.getByText('ข้อมูลร้านค้า').click();
            await page.waitForTimeout(500);    // รอ 0.5 วินาที
            await page.getByPlaceholder('กรอกชื่อร้านค้า').click();
            await page.getByPlaceholder('กรอกชื่อร้านค้า').fill('เอกชัย จำกัด');
            await expect(page.getByPlaceholder('กรอกชื่อร้านค้า')).toHaveValue('เอกชัย จำกัด');
        })

        await test.step('แก้ไขรูปหรือเพิ่มรูป', async () => {
            const hasDeleteButton = await page.locator(`//div[@class='del']//img[1]`).count();

            if (hasDeleteButton > 0) {
                await page.locator(`//div[@class='del']//img[1]`).click();
                await page.locator(`//button[text()='ลบ']`).click();
            }else{
                const filePath = '/Users/iiiaob/Works/TNT/thai-nam-thip-e2e/data-test/image1.png';
                await page.setInputFiles('input[type=file]', filePath);
            }
        })
    });

});



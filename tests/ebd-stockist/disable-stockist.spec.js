const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');

test.describe('ตรวจสอบการใช้งาน Tab Menu ข้อมูลร้านค้า', async () => {

    test.beforeEach(async ({ page }) => {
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
        });

    });
    //test('กรณีแก้ไขโลโก้ร้านค้า', async ({ page }) => {
    // await test.step('แก้ไขรูปหรือเพิ่มรูปภาพ', async () => {
    //     const hasDeleteButton = await page.locator(`//div[@class='del']//img[1]`).count();
    //     await page.waitForTimeout(500);

    //     if (hasDeleteButton > 0) {
    //         await page.locator(`//div[@class='del']//img[1]`).click();
    //         await page.locator(`//button[text()='ลบ']`).click();
    //         await page.waitForTimeout(500);
    //     }else{
    //         const filePath = '../../../data-test/image1.png';
    //         await page.setInputFiles('input[type=file]', filePath);
    //         await page.waitForTimeout(500);
    //     }
    // })
    //});

    test('กรณีแก้ไข field ข้อมูลผู้ลงทะเบียน', async ({ page }) => {
        await test.step('แก้ไขชื่อร้านค้า', async () => {
            await page.getByText('ข้อมูลร้านค้า').click();
            await page.waitForTimeout(500);    // รอ 0.5 วินาที
            await page.getByPlaceholder('กรอกชื่อร้านค้า').click();
            await page.getByPlaceholder('กรอกชื่อร้านค้า').fill('จุ่มร้านแซ่บคัก');
            await expect(page.getByPlaceholder('กรอกชื่อร้านค้า')).toHaveValue('จุ่มร้านแซ่บคัก');
        });

        await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
            await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').click();
            await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').fill('บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด');
            await expect(page.getByPlaceholder('กรอกชื่อที่จดทะเบียน')).toHaveValue('บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด');
        });

        await test.step('แก้ไขเลขประจำตัวผู้เสียภาษีอากร', async () => {
            await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').click();
            await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').fill('2-1266-21023-18-4');
            await expect(page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร')).toHaveValue('2-1266-21023-18-4');
        });

        await test.step('แก้ไขชื่อ', async () => {
            await page.getByPlaceholder('กรอกชื่อ', { exact: true }).click();
            await page.getByPlaceholder('กรอกชื่อ', { exact: true }).fill('ธนาถอน');
            await expect(page.getByPlaceholder('กรอกชื่อ', { exact: true })).toHaveValue('ธนาถอน');
        });

        await test.step('แก้ไขนามสกุล', async () => {
            await page.getByPlaceholder('กรอกนามสกุล').click();
            await page.getByPlaceholder('กรอกนามสกุล').fill('ณ กรุงธนบุรี');
            await expect(page.getByPlaceholder('กรอกนามสกุล')).toHaveValue('ณ กรุงธนบุรี');
        });

        await test.step('แก้ไขหมายเลขโทรศัพท์มือถือ', async () => {
            await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
            await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').fill('088-1482399');
            await expect(page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ')).toHaveValue('088-1482399');
        });

        await test.step('ชื่อบัญชีรับเงิน', async () => {
            await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').click();
            await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').fill('จุ่มร้านแซ่บคัก');
            await expect(page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน')).toHaveValue('จุ่มร้านแซ่บคัก');
        });

        await test.step('ธนาคารบัญชีรับเงิน "ธนาคารทหารไทยธนชาต"', async () => {
            await page.getByTitle('Clear all').first().click();
            await page.locator('.ng-arrow-wrapper').first().click();
            await page.getByRole('option', { name: 'ธนาคารทหารไทยธนชาต' }).click();
        });

        await test.step('เลขบัญชีบัญชีรับเงิน', async () => {
            await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').click();
            await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').fill('0111234567');
            await expect(page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน')).toHaveValue('0111234567');
        });
    });

    test('แก้ไข Field ข้อมูลที่ตั้งร้านค้า', async ({ page }) => {
        await page.locator('รหัสไปรษณีย์');
        await page.waitForTimeout(500);  // รอ 0.5 วินาที
        await page.locator('#postCode').click();
        await page.locator('#postCode').fill('66000');
        await expect(page.locator('#postCode')).toHaveValue('66000');
    });

    // await test.step('xxxxxxxxxxxxxxx', async () => {
    //     await page.getByTitle('Clear all').nth(1).click();
    //     await page.locator('.col-md-3 > .ng-untouched > .form-group > .ng-select-typeahead > .ng-select-container > .ng-arrow-wrapper').first().click();
    //     await page.getByRole('option', { name: 'ปากทาง' }).click();
    // })

})

    // test('แก้ไขข้อมูลร้านค้าผ่าน Tab Menu ปิดการใช้งาน', async ({ page }) => {
    // const adminLogin = new TNTLoginPage(page);

    // await test.step('ผู้ใช้งานทำการ login ด้วย Role eBD', async () => {
    //     await adminLogin.gotoLoginAdminPage();
    //     await page.locator('#kc-current-locale-link').click();
    //     await page.getByRole('link', { name: 'ไทย' }).click();
    //     // await page.getByRole('link', { name: 'English' }).click();
    //     await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);

    // });

    // await test.step('เลือกร้านค้าที่ต้องการแก้ไขผ่าน Tab Menu ปิดการใช้งาน', async () => {
    //     await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
    //     await page.locator(`(//div[@class='tab-section']//div)[2]`).click();
    //     await page.waitForTimeout(500);    // รอ 0.5 วินาที
    //     await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[6]/td[8]/div[1]/button[1]/i[1]`).click();
    // })


    // await test.step('แก้ไขรูปหรือเพิ่มรูปภาพ', async () => {
    //     const hasDeleteButton = await page.locator(`//div[@class='del']//img[1]`).count();
    //     await page.waitForTimeout(500);

    //     if (hasDeleteButton > 0) {
    //         await page.locator(`//div[@class='del']//img[1]`).click();
    //         await page.locator(`//button[text()='ลบ']`).click();
    //         await page.waitForTimeout(500);
    //     }else{
    //         const filePath = '../../../data-test/image1.png';
    //         await page.setInputFiles('input[type=file]', filePath);
    //         await page.waitForTimeout(500);
    //     }
    // })

    // await test.step('แก้ไขชื่อร้านค้า', async () => {
    //     await page.getByText('ข้อมูลร้านค้า').click();
    //     await page.waitForTimeout(500);    // รอ 0.5 วินาที
    //     await page.getByPlaceholder('กรอกชื่อร้านค้า').click();
    //     await page.getByPlaceholder('กรอกชื่อร้านค้า').fill('จุ่มร้านแซ่บคัก');
    //     await expect(page.getByPlaceholder('กรอกชื่อร้านค้า')).toHaveValue('จุ่มร้านแซ่บคัก');
    // })

    // await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
    //     await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').click();
    //     await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').fill('บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด');
    //     await expect(page.getByPlaceholder('กรอกชื่อที่จดทะเบียน')).toHaveValue('บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด');
    // })

    // await test.step('แก้ไขเลขประจำตัวผู้เสียภาษีอากร', async () => {
    //     await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').click();
    //     await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').fill('2-1266-21023-18-4');
    //     await expect(page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร')).toHaveValue('2-1266-21023-18-4');
    // })

    // await test.step('แก้ไขชื่อ', async () => {
    //     await page.getByPlaceholder('กรอกชื่อ', { exact: true }).click();
    //     await page.getByPlaceholder('กรอกชื่อ', { exact: true }).fill('ธนาถอน');
    //     await expect(page.getByPlaceholder('กรอกชื่อ', { exact: true })).toHaveValue('ธนาถอน');
    // })

    // await test.step('แก้ไขนามสกุล', async () => {
    //     await page.getByPlaceholder('กรอกนามสกุล').click();
    //     await page.getByPlaceholder('กรอกนามสกุล').fill('ณ กรุงธนบุรี');
    //     await expect(page.getByPlaceholder('กรอกนามสกุล')).toHaveValue('ณ กรุงธนบุรี');
    // })

    // await test.step('แก้ไขหมายเลขโทรศัพท์มือถือ', async () => {
    //     await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
    //     await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').fill('088-1482399');
    //     await expect(page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ')).toHaveValue('088-1482399');
    // })

    // await test.step('ชื่อบัญชีรับเงิน', async () => {
    //     await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').click();
    //     await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').fill('จุ่มร้านแซ่บคัก');
    //     await expect(page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน')).toHaveValue('จุ่มร้านแซ่บคัก');
    // })

    // await test.step('ธนาคารบัญชีรับเงิน "ธนาคารทหารไทยธนชาต"', async () => {
    //     await page.getByTitle('Clear all').first().click();
    //     await page.locator('.ng-arrow-wrapper').first().click();
    //     await page.getByRole('option', { name: 'ธนาคารทหารไทยธนชาต' }).click();
    // })

    // await test.step('เลขบัญชีบัญชีรับเงิน', async () => {
    //     await page.getByPlaceholder('กรอกเลขบัญชีบัญชีรับเงิน').click();
    //     await page.getByPlaceholder('กรอกเลขบัญชีบัญชีรับเงิน').fill('0111234567');
    //     await expect(page.getByPlaceholder('กรอกเลขบัญชีบัญชีรับเงิน')).toHaveValue('0111234567');
    // })
    // });

// });



const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');

test.describe('สามารถแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้าได้สำเร็จ', async () => {

    test.beforeEach(async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);

        await test.step('ผู้ใช้งาน login ด้วย Role eBD', async () => {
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
    // test('TC001-ผู้ใช้งานเลือกแก้ไขสถานะ', async ({ page }) => {
    //     await test.step('แก้ไขสถานะ', async () => {
            
    //     })
    // })
    test('TC002-ผู้ใช้งานเลือกแก้ไขโลโก้ร้านค้า', async ({ page }) => {
        await test.step('แก้ไขรูปหรือเพิ่มรูปภาพ', async () => {
            const hasDeleteButton = await page.locator(`//div[@class=\'del\']//img[1]`).count();
            await page.waitForTimeout(1000);

            if (hasDeleteButton < 0) {
                // await page.locator(`//div[@class=\'del\']//img[1]`).click();
                // await page.locator(`//button[text()='ลบ']`).click();
                // await page.waitForTimeout(1000);
                const filePath = './../../data-test/image1.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(500);
            }
            else {
                // await page.waitForTimeout(500);
                // const filePath = './../../data-test/image1.png';
                // await page.setInputFiles('input[type=file]', filePath);
                await page.locator(`//div[@class=\'del\']//img[1]`).click();
                await page.locator(`//button[text()='ลบ']`).click();
                await page.waitForTimeout(1000);
            }
        });
    });

    test('กรณีแก้ไข field ข้อมูลผู้ลงทะเบียน', async ({ page }) => {
        await test.step('แก้ไขชื่อร้านค้า', async () => {
            await page.getByText('ข้อมูลร้านค้า').click();
            await page.waitForTimeout(500);    // รอ 0.5 วินาที
            await page.getByPlaceholder('กรอกชื่อร้านค้า').fill('จุ่มร้านแซ่บคัก');
            await expect(page.getByPlaceholder('กรอกชื่อร้านค้า')).toHaveValue('จุ่มร้านแซ่บคัก');
        });

        await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
            await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').fill('บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด');
            await expect(page.getByPlaceholder('กรอกชื่อที่จดทะเบียน')).toHaveValue('บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด');
        });

        await test.step('แก้ไขเลขประจำตัวผู้เสียภาษีอากร', async () => {
            await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').fill('2-1266-21023-18-4');
            await expect(page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร')).toHaveValue('2-1266-21023-18-4');
        });

        await test.step('แก้ไขชื่อ', async () => {
            await page.getByPlaceholder('กรอกชื่อ', { exact: true }).fill('ธนาถอน');
            await expect(page.getByPlaceholder('กรอกชื่อ', { exact: true })).toHaveValue('ธนาถอน');
        });

        await test.step('แก้ไขนามสกุล', async () => {
            await page.getByPlaceholder('กรอกนามสกุล').fill('ณ กรุงธนบุรี');
            await expect(page.getByPlaceholder('กรอกนามสกุล')).toHaveValue('ณ กรุงธนบุรี');
        });

        await test.step('แก้ไขหมายเลขโทรศัพท์มือถือ', async () => {
            await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').fill('088-1482399');
            await expect(page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ')).toHaveValue('088-1482399');
        });

        await test.step('ชื่อบัญชีรับเงิน', async () => {
            await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').fill('จุ่มร้านแซ่บคัก');
            await expect(page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน')).toHaveValue('จุ่มร้านแซ่บคัก');
        });

        await test.step('ธนาคารบัญชีรับเงิน "ธนาคารทหารไทยธนชาต"', async () => {
            await page.getByTitle('Clear all').first().click();
            await page.locator('.ng-arrow-wrapper').first().click();    //+++++++++++++++++++++++++++++
            await page.getByRole('option', { name: 'ธนาคารทหารไทยธนชาต' }).click(); //++++++++++++++++++++++++
        });

        await test.step('เลขบัญชีบัญชีรับเงิน', async () => {
            await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').fill('0111234567');
            await expect(page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน')).toHaveValue('0111234567');
        });
    });

    test('ผู้ใช้งานเลือกแก้ไข Field ข้อมูล Section ที่ตั้งร้านค้า', async ({ page }) => {
        await test.step('รหัสไปรษณีย์ ตำบล อำเภอ จังหวัด', async () => {
            await page.waitForTimeout(500);  // รอ 0.5 วินาที
            await page.locator('#postCode').fill('66000');
            await expect(page.locator('#postCode')).toHaveValue('66000');
        });
        await test.step('ที่อยู่', async () => {
            await page.locator('#address').fill('11/1 ต.บ้านบ่อ อ.เมือง จ.พิจิตร');
        });
    });
    test('ผู้ใช้งานเลือกแก้ไข Field ข้อมูล Sectionที่อยู่สำหรับการเรียกเก็บเงิน', async ({ page }) => {
        const Chackbox = await page.getByRole('checkbox').count();
        await page.waitForTimeout(500);

        if (Chackbox > 0) {
            await page.getByRole('checkbox').uncheck();
        }
 
        await test.step('ที่อยู่สำหรับการเรียกเก็บเงิน', async () => {
            await page.locator('#billingPostCode').fill('65000');
            await page.locator(`(//span[@class='ng-arrow-wrapper'])[3]`).click();   //+++++++++++++
             await page.getByRole('option', { name: 'ท่าทอง' }).click();  //++++++++++++
        })
        await test.step('ที่อยู่', async () => {
            await page.locator('#billingAddress').fill('บ้านเลขที่44 ม.10 ต.ท่าทอง อ.เมื่องพิษณุโลก จ.พิษณุโลก 65000');
        });
    });

    test('เลือกบันทึกการแก้ไข', async ({ page }) => {
        await test.step('เลือกบันทึกการแก้ไข', async () => {
            await page.getByText('บันทึก').click();
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
        })
    });

    // test.afterEach(async ({ page }) => {
    //     await page.getByText('บันทึก').click();

    // });

});

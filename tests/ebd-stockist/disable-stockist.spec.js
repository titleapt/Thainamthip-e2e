const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');
const { TNTEditPage } = require('../../pageObject/tnt-edit-page');

test.describe('แก้ไขข้อมูล Tab Menu ข้อมูลร้านค้าได้สำเร็จ', async () => {
    // const dataCreationInfo = {
    //     logo: './../../data-test/image1.png',
    // }
    // const filePath = "./../../data-test/image1.png";
    const dataRegisInfo = {
        StoreName: 'จุ่มร้านแซ่บคักคัก',
        RegisteredName: 'บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด',
        TaxID: '2-1266-21023-18-4',
        FirstName: 'ธนาถอน',
        LastName: 'รุ่งเรืองศรีสุข',
        MobilePhoneNo: '088-1482399',
        BankAccountName: 'จุ่มร้านแซ่บคักคัก',
        RegistrantSubdistrict: 'ธนาคารทหารไทยธนชาต',
        BankAccountNo: '0111234567'
    };
    const dataStoreAddress = {
        PostCode: '66000',
        Subdistrict: 'ในเมือง',
        Address: 'บ้านเลขที่ 10 หมู่ 3 ต.บ้านบ่อ เขตห้วยขวาง กรุงเทพมหานคร 10310'
    }
    const dataBillingAddress = {
        BillingPostCode: '66000',
        BillingSubdistrict: 'ในเมือง',
        BillingAddress: 'บ้านเลขที่44 ม.10 ต.ท่าทอง อ.เมื่องพิษณุโลก จ.พิษณุโลก 65000'
    }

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

            await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[6]/td[8]/div[1]/button[1]/img[1]`).click();
        });
    });
    // test('TC_C_001-ผู้ใช้งานเลือกตรวจสอบปุ่มสถานะ', async ({ page }) => {     //เช็ค Toggle
    //     await test.step('แก้ไขสถานะ', async () => {
    //         await page.locator('#flexSwitchCheckChecked').check();
    //         await page.waitForTimeout(1000);
    //         await page.locator('#flexSwitchCheckChecked').uncheck();
    //     })
    // });
    

    test('TC001-ผู้ใช้งานเลือกแก้ไขโลโก้ร้านค้า', async ({ page }) => {
        const save = new TNTEditPage(page);
        // const regisInformation = new TNTEditPage(page);
        // await regisInformation.editLogo();
        // await page.waitForTimeout(2000);
        // const AccountCreationInformation = new TNTEditPage(page);
        // await 
        // await AccountCreationInformation.editLogo(dataCreationInfo.logo);
        // await page.waitForTimeout(2000);
        const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ

        if (await element.isVisible()) {    //ตรวจสอบว่ามีปุ่มลบไหม
            await page.locator(`//div[@class=\'del\']//img[1]`).click();       //ถ้ามี กดปุ่มลบ
            await page.locator(`//button[text()='ลบ']`).click();           //กดปุ่มลบบน Modal
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(2000);
        } else {
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            // await page.waitForTimeout(500);
        }
        await save.buttonSavesdit();
    });
    test('TC002-ผู้ใช้งานเลือกแก้ไข field section ข้อมูลผู้ลงทะเบียน', async ({ page }) => {
        const regisInformation = new TNTEditPage(page);
        const save = new TNTEditPage(page);

        await test.step('แก้ไขชื่อร้านค้า', async () => {
            await regisInformation.editStoreName(dataRegisInfo.StoreName);            
        })
        await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
            await regisInformation.editRegisteredName(dataRegisInfo.RegisteredName);
        })
        await test.step('แก้ไขเลขประจําตัวผู้เสียภาษี', async () => {
            await regisInformation.editTaxID(dataRegisInfo.TaxID);
        })
        await test.step('แก้ชื่อและนามสกุล', async () => {
            await regisInformation.editFirstNameAndLastName(dataRegisInfo.FirstName, dataRegisInfo.LastName);
        })
        await test.step('แก้ไขหมายเลขโทรศัพท์มือถือ', async () => {
            await regisInformation.editMobilePhoneNo(dataRegisInfo.MobilePhoneNo);
        })
        await test.step('แก้ไขชื่อบัญชีรับเงิน', async () => {
            await regisInformation.editBankAccountName(dataRegisInfo.BankAccountName);
        })
        await test.step('แก้ไขธนาคารบัญชีรับเงิน', async () => {
            await regisInformation.editBankServiceProvider(dataRegisInfo.RegistrantSubdistrict); //ชื่อธนาคาร
        })
        await test.step('แก้ไขเลขบัญชีบัญชีรับเงิน', async () => {
            await regisInformation.editBankAccountNo(dataRegisInfo.BankAccountNo);
        })
        // await page.waitForTimeout(2000);
        await save.buttonSavesdit();
    });

    test('TC003-ผู้ใช้งานเลือกแก้ไข Field Section ที่ตั้งร้านค้า', async ({ page }) => {
        const storeAddress = new TNTEditPage(page);
        const save = new TNTEditPage(page);

        await test.step('แก้ไขรหัสไปรษณีย์ ตำบล', async () => {
            await storeAddress.editPostCode(dataStoreAddress.PostCode);
            await storeAddress.editSubdistrict(dataStoreAddress.Subdistrict);
        });
        await test.step('แก้ไขที่อยู่', async () => {
            await storeAddress.editAddress(dataStoreAddress.Address);
        });
        await save.buttonSavesdit();
        // await page.waitForTimeout(2000);
    });

    test('TC004-ผู้ใช้งานเลือกแก้ไข Field Section ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า', async ({ page }) => {
        const billingAddress = new TNTEditPage(page);
        const save = new TNTEditPage(page);

        await test.step('ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า', async () => {
            await billingAddress.checkbox(dataBillingAddress.BillingPostCode);
            await billingAddress.editbillingPostCode(dataBillingAddress.BillingSubdistrict);
            await billingAddress.editbillingAddress(dataBillingAddress.BillingAddress);
        });
        await save.buttonSavesdit();
 

    });

    test('TC005-ผู้ใช้งานเลือกแก้ไข Field Section อื่นๆ', async ({ page }) => {
        
    })
    // test.afterEach(async ({ page }) => {
    //     // await page.getByText('บันทึก').click();
    //     await test.step('เลือกบันทึกการแก้ไข', async () => {
    //         await page.getByText('บันทึก').click();
    //         await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
    //     })

    // });

});

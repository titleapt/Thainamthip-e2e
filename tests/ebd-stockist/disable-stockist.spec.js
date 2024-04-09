const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');
const { TNTEditPage } = require('../../pageObject/tnt-edit-page');
const { TNTDashboardPage } = require('../../pageObject/tnt-dashboard-page')

test.describe('แก้ไขข้อมูล Tab Menu ข้อมูลร้านค้าได้สำเร็จ', async () => {
    const dataRegisInfo = {
        StoreName: 'จุ่มร้านแซ่บคักคัก',
        RegisteredName: 'บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด',
        TaxID: '2-1266-21023-18-5',
        FirstName: 'ธนาถอน',
        LastName: 'รุ่งเรืองศรีสุข',
        MobilePhoneNo: '088-1111112',
        BankAccountName: 'จุ่มร้านแซ่บคักคัก',
        RegistrantSubdistrict: 'ธนาคารกสิกรไทย', 
        /*กรณีแก้ไขธนาคาร ถ้ามีค่าธนาคารอยู่ใน field กรอกข้อมูลแล้ว จะไม่แสดงใน dropdown รายชื่อธนาคาร 
        ทำให้ run automate ธนาคารที่เลือกของ test data ไม่เจอธนาคารนั้น*/
        BankAccountNo: '0111234567'
    };
    const dataStoreAddress = {
        PostCode: '66000',
        Subdistrict: 'ในเมือง',
        Address: 'บ้านเลขที่ 10 หมู่ 3 ต.บ้านบ่อ เขตห้วยขวาง กรุงเทพมหานคร 10310'
    }
    const dataBillingAddress = {
        BillingPostCode: '66000',
        BillingSubdistrict: 'ปากทาง',
        BillingAddress: 'บ้านเลขที่44 ม.10 ต.ท่าทอง อ.เมื่องพิษณุโลก จ.พิษณุโลก 65000'
    }
    // const filePath = "./data-test/image1.png"; ใช้คู่กับบรรทัด 52-55

    test.beforeEach(async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        const gotoeditpage = new TNTDashboardPage(page);

        await test.step('ผู้ใช้งาน login ด้วย Role eBD', async () => {
            await adminLogin.gotoLoginAdminPage();
            await page.locator('#kc-current-locale-link').click();
            await page.getByRole('link', { name: 'ไทย' }).click();
            // await page.getByRole('link', { name: 'English' }).click();
            await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
        });

        await test.step('เลือกร้านค้าที่ต้องการแก้ไขผ่าน Tab Menu ปิดการใช้งาน', async () => {
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
            await gotoeditpage.gotoStockistPageEditByDisable();
            await page.waitForTimeout(500);    // รอ 0.5 วินาที
            await gotoeditpage.gotoStockistPageByEditBtn();
        
        });
    });

    // test('TC001-ผู้ใช้งานเลือกแก้ไขโลโก้ร้านค้า', async ({ page }) => {
    //     const regisInformation = new TNTEditPage(page);
    //     await regisInformation.editLogo(filePath);
    // });

    test('TC001-ผู้ใช้งานเลือกแก้ไขโลโก้ร้านค้า', async ({ page }) => {
        const save = new TNTEditPage(page);
        const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ

        if (await element.isVisible()) {    //ตรวจสอบว่ามีปุ่มลบไหม
            await page.locator(`//div[@class=\'del\']//img[1]`).click();       //ถ้ามี กดปุ่มลบ
            await page.locator(`//button[text()='ลบ']`).click();           //กดปุ่มลบบน Modal
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(3000);
        } else {
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(2000);
        }
        // await save.buttonSavesdit();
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
        // await save.buttonSavesdit();
    });

    test('TC003-ผู้ใช้งานเลือกแก้ไข Field Section ที่ตั้งร้านค้า', async ({ page }) => {
        const storeAddress = new TNTEditPage(page);
        // const save = new TNTEditPage(page);

        await test.step('แก้ไขรหัสไปรษณีย์ ตำบล', async () => {
            await storeAddress.editPostCode(dataStoreAddress.PostCode);
            await storeAddress.editSubdistrict(dataStoreAddress.Subdistrict);
        });
        await test.step('แก้ไขที่อยู่', async () => {
            await storeAddress.editAddress(dataStoreAddress.Address);
        });
        //await save.buttonSavesdit();
        //await page.waitForTimeout(2000);
    });

    test('TC004-ผู้ใช้งานเลือกแก้ไข Field Section ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า', async ({ page }) => {
        const billingAddress = new TNTEditPage(page);
        // const save = new TNTEditPage(page);

        await test.step('ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า', async () => {
            await billingAddress.checkbox(dataBillingAddress.BillingPostCode);
            await billingAddress.editbillingPostCode(dataBillingAddress.BillingSubdistrict);
            await billingAddress.editbillingAddress(dataBillingAddress.BillingAddress);
        });
        // await save.buttonSavesdit();
 

    });

    test.afterEach(async ({ page }) => {
        await test.step('Logout', async () => {
            await page.waitForTimeout(500);
            await page.locator('app-side-bar div').filter({ hasText: /^ร้านค้าส่ง$/ }).click();    //Tabsidebar ร้านค้าส่ง
            await page.locator('app-nav-bar i').nth(2).click();
            await page.getByText('ออกจากระบบ').click();
            await page.getByRole('button', { name: 'ตกลง' }).click();
            
        })

    });

});

const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');
const { TNTEditPage } = require('../../pageObject/tnt-edit-page');
const { TNTDashboardPage } = require('../../pageObject/tnt-dashboard-page')
const { TNTErrormessage } = require('../../pageObject/tnt-eBD-failed');
const { error } = require('console');

const dataRegisInfo = {
    StoreName: 'จุ่มร้านแซ่บคักคัก',
    RegisteredName: 'บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด',
    TaxID: '2-1266-21023-18-5',
    TaxIDNotComplete: "1-2345",
    FirstName: 'ธนา',
    LastName: 'รุ่งเรืองศรีสุข',
    MobilePhoneNo: '088-1111112',
    MobilePhoneNo_NotComplete: '088-11',
    BankAccountName: '',
    RegistrantSubdistrict: 'ธนาคารกสิกรไทย', 
    BankAccountNo: '0111234567'
};
const dataStoreAddress = {
    PostCode: '',
    Subdistrict: '',
    Address: 'บ้านเลขที่ 10 หมู่ 3 ต.บ้านบ่อ เขตห้วยขวาง กรุงเทพมหานคร 10310'
}
const dataBillingAddress = {
    BillingPostCode: '66000',
    BillingSubdistrict: 'โรงช้าง',
    BillingAddress: ''
}
test.beforeEach(async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const gotoeditpage = new TNTDashboardPage(page);
    const gototabInformation = new TNTDashboardPage(page);

    await test.step('ผู้ใช้งาน login ด้วย Role eBD', async () => {
        await adminLogin.gotoLoginAdminPage();
        // await page.getByRole('link', { name: 'English' }).click();
        await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    });

    await test.step('เลือกร้านค้าที่ต้องการแก้ไขผ่าน Tab Menu ปิดการใช้งาน', async () => {
        await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
        await page.waitForTimeout(500);
        await gotoeditpage.gotoStockistPageEditByDisable();
        await page.waitForTimeout(500);    
        await gototabInformation.gotoStockistPageByEditBtn();   //กดปุ่มดินสอ
    
    });
});
test.describe('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่งใน Tab ปิดการใช้งาน ไม่สำเร็จ', async () => {
    test('ผู้ใช้งานแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้า โดยไม่ได้กรอกข้อมูลในส่วนของผู้ลงทะเบียน', async ({ page }) => {
        const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
        const InformationStockist = new TNTEditPage(page);
        const errorMessage = new TNTErrormessage(page)

        await test.step('กด Tab ข้อมูลร้านค้า', async () => {
            await page.getByRole('button', { name: 'ข้อมูลร้านค้า' }).click();
        })
        await page.waitForTimeout(1500);
        await test.step('แก้ไขโลโก้ร้านค้า', async () => {
            if (await element.isVisible()) { 
                await page.locator(`//div[@class=\'del\']//img[1]`).click();       //ถ้ามี กดปุ่มลบ
                await page.locator(`//button[text()='ลบ']`).click();           //กดปุ่มลบบน Modal
                const filePath = './../../data-test/image1.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(3000);
            } else {
                const filePath = './../../data-test/image1.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(3000);
            }
        })
        await test.step('แก้ไขชื่อร้านค้า', async () => {
            await InformationStockist.editStoreName(dataRegisInfo.StoreName);
        })
        await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
            await InformationStockist.editRegisteredName(dataRegisInfo.RegisteredName);
        })
        await test.step('แก้ไขเลขประจําตัวผู้เสียภาษี', async () => {
            await InformationStockist.editTaxID(dataRegisInfo.TaxID);
        })
        await test.step('แก้ชื่อและนามสกุล', async () => {
            await InformationStockist.editFirstNameAndLastName(dataRegisInfo.FirstName, dataRegisInfo.LastName);
        })
        await test.step('ลบชื่อบัญชีรับเงิน', async () => {
            await InformationStockist.editBankAccountName(dataRegisInfo.BankAccountName);
        })
        await test.step('แก้ไขธนาคารบัญชีรับเงิน', async () => {
            await InformationStockist.editBankServiceProvider(dataRegisInfo.RegistrantSubdistrict); //ชื่อธนาคาร
        })
        await test.step('แก้ไขเลขบัญชีบัญชีรับเงิน', async () => {
            await InformationStockist.editBankAccountNo(dataRegisInfo.BankAccountNo);
        })
        await test.step('กดบันทึกการแก้ไข', async () => {
            const save = new TNTEditPage(page);
            await page.waitForTimeout(500);
            await save.buttonSaveedit();
            await errorMessage.checkErrorMessageOfRegistrantInformation('ชื่อบัญชีรับเงิน*กรุณากรอกข้อมูล');                  
        });
});
test('ผู้ใช้งานแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้า โดยไม่ได้กรอกเลขประจำตัวผู้เสียภาษีอากรไม่ครบ', async ({ page }) => {
    const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
    const InformationStockist = new TNTEditPage(page);
    const errorMessage = new TNTErrormessage(page)

    await test.step('กด Tab ข้อมูลร้านค้า', async () => {
        await page.getByRole('button', { name: 'ข้อมูลร้านค้า' }).click();
    })
    await page.waitForTimeout(1500);
    await test.step('แก้ไขโลโก้ร้านค้า', async () => {
        if (await element.isVisible()) { 
            await page.locator(`//div[@class=\'del\']//img[1]`).click();       //ถ้ามี กดปุ่มลบ
            await page.locator(`//button[text()='ลบ']`).click();           //กดปุ่มลบบน Modal
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(3000);
        } else {
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(3000);
        }
    })
    await test.step('แก้ไขชื่อร้านค้า', async () => {
        await InformationStockist.editStoreName(dataRegisInfo.StoreName);
    })
    await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
        await InformationStockist.editRegisteredName(dataRegisInfo.RegisteredName);
    })
    await test.step('แก้ไขเลขประจําตัวผู้เสียภาษี', async () => {
        await InformationStockist.editTaxID(dataRegisInfo.TaxIDNotComplete);
    })
    await test.step('แก้ชื่อและนามสกุล', async () => {
        await InformationStockist.editFirstNameAndLastName(dataRegisInfo.FirstName, dataRegisInfo.LastName);
    })
    await test.step('แก้ไขธนาคารบัญชีรับเงิน', async () => {
        await InformationStockist.editBankServiceProvider(dataRegisInfo.RegistrantSubdistrict); //ชื่อธนาคาร
    })
    await test.step('แก้ไขเลขบัญชีบัญชีรับเงิน', async () => {
        await InformationStockist.editBankAccountNo(dataRegisInfo.BankAccountNo);
    })
    await test.step('กดบันทึกการแก้ไข', async () => {
        const save = new TNTEditPage(page);
        await page.waitForTimeout(500);
        await save.buttonSaveedit();
        await errorMessage.errormessageTaxIdNotComplete('จำนวนขั้นต่ำ 13 ตัว');                  
    });
});
test('ผู้ใช้งานแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้า โดยกรอกหมายเลขโทรศัพท์ไม่ครบ', async ({ page }) => {
    const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
    const InformationStockist = new TNTEditPage(page);
    const errorMessage = new TNTErrormessage(page)

    await test.step('กด Tab ข้อมูลร้านค้า', async () => {
        await page.getByRole('button', { name: 'ข้อมูลร้านค้า' }).click();
    })
    await page.waitForTimeout(1500);
    await test.step('แก้ไขโลโก้ร้านค้า', async () => {
        if (await element.isVisible()) { 
            await page.locator(`//div[@class=\'del\']//img[1]`).click();       //ถ้ามี กดปุ่มลบ
            await page.locator(`//button[text()='ลบ']`).click();           //กดปุ่มลบบน Modal
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(3000);
        } else {
            const filePath = './../../data-test/image1.png';
            await page.setInputFiles('input[type=file]', filePath);
            await page.waitForTimeout(3000);
        }
    })
    await test.step('แก้ไขชื่อร้านค้า', async () => {
        await InformationStockist.editStoreName(dataRegisInfo.StoreName);
    })
    await test.step('แก้ไขชื่อที่จดทะเบียน', async () => {
        await InformationStockist.editRegisteredName(dataRegisInfo.RegisteredName);
    })
    await test.step('แก้ไขเลขประจําตัวผู้เสียภาษี', async () => {
        await InformationStockist.editTaxID(dataRegisInfo.TaxID);
    })
    await test.step('แก้ชื่อและนามสกุล', async () => {
        await InformationStockist.editFirstNameAndLastName(dataRegisInfo.FirstName, dataRegisInfo.LastName);
    })
    await test.step('แก้ไขหมายเลขโทรศัพท์แต่ไม่ครบ', async () => {
        await InformationStockist.editMobilePhoneNo(dataRegisInfo.MobilePhoneNo_NotComplete);
    })
    await test.step('แก้ไขธนาคารบัญชีรับเงิน', async () => {
        await InformationStockist.editBankServiceProvider(dataRegisInfo.RegistrantSubdistrict); //ชื่อธนาคาร
    })
    await test.step('แก้ไขเลขบัญชีบัญชีรับเงิน', async () => {
        await InformationStockist.editBankAccountNo(dataRegisInfo.BankAccountNo);
    })
    await test.step('กดบันทึกการแก้ไข', async () => {
        const save = new TNTEditPage(page);
        await page.waitForTimeout(500);
        await save.buttonSaveedit();
        await errorMessage.errormessageTelNoNotComplete('จำนวนขั้นต่ำ 10 ตัว');                  
    });
});

    test('ผู้ใช้งานแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้า โดยไม่ได้กรอกข้อมูลในส่วนของที่ตั้งร้่านค้า', async ({ page }) => {
        const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
        const InformationStockist = new TNTEditPage(page);
        const errorMessage = new TNTErrormessage(page)

        await test.step('กด Tab ข้อมูลร้านค้า', async () => {
            await page.getByRole('button', { name: 'ข้อมูลร้านค้า' }).click();
        })
        await page.waitForTimeout(1500);
        await test.step('แก้ไขรหัสไปรษณีย์ ตำบล', async () => {
            await InformationStockist.editPostCode(dataStoreAddress.PostCode);
            await page.waitForTimeout(1000);
        });
        await test.step('แก้ไขที่อยู่', async () => {
            await InformationStockist.editAddress(dataStoreAddress.Address);
        });
        await test.step('กดบันทึกการแก้ไข', async () => {
            const save = new TNTEditPage(page);
            await page.waitForTimeout(500);
            await save.buttonSaveedit();  
            await errorMessage.checkErrorMessageOfPostCode('รหัสไปรษณีย์*กรุณากรอกข้อมูล');   
            await errorMessage.checkErrorMessageOfSubDistrict('ตำบล*เลือกตำบลกรุณากรอกข้อมูล');   
            await errorMessage.checkErrorMessageOfDistrict('อำเภอ*กรุณากรอกข้อมูล');   
            await errorMessage.checkErrorMessageOfProvince('จังหวัด*กรุณากรอกข้อมูล');   

        });
    });
    test('ผู้ใช้งานแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้า โดยไม่ได้กรอกข้อมูลในส่วนของที่อยู่สำหรับการเรียกเก็บเงิน', async ({ page }) => {
        const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
        const InformationStockist = new TNTEditPage(page);
        const errorMessage = new TNTErrormessage(page)

        await test.step('ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า', async () => {
            await page.waitForTimeout(1000);
            await InformationStockist.checkbox(dataBillingAddress.BillingPostCode);
            await page.waitForTimeout(1000);
            await InformationStockist.editbillingPostCode(dataBillingAddress.BillingSubdistrict);
            await InformationStockist.editbillingAddress(dataBillingAddress.BillingAddress);
        });
        await test.step('กดบันทึกการแก้ไข', async () => {
            const save = new TNTEditPage(page);
            await page.waitForTimeout(500);
            await save.buttonSaveedit();  
            await errorMessage.checkErrorMessageOfBilling('ที่อยู่*กรุณากรอกข้อมูล');          
    });
    });
});

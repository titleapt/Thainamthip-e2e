const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { users } = require('../../data-test/data.json');
<<<<<<< HEAD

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
=======
const { TNTEditPage } = require('../../pageObject/tnt-edit-page');
const { TNTDashboardPage } = require('../../pageObject/tnt-dashboard-page')

const dataRegisInfo = {
    StoreName: 'จุ่มร้านแซ่บคักคัก',
    RegisteredName: 'บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด',
    TaxID: '2-1266-21023-18-5',
    FirstName: 'ธนา',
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
    Subdistrict: 'ย่านยาว',
    Address: 'บ้านเลขที่ 10 หมู่ 3 ต.บ้านบ่อ เขตห้วยขวาง กรุงเทพมหานคร 10310'
}
const dataBillingAddress = {
    BillingPostCode: '66000',
    BillingSubdistrict: 'ในเมือง',
    BillingAddress: 'บ้านเลขที่44 ม.10 ต.ท่าทอง อ.เมื่องพิษณุโลก จ.พิษณุโลก 65000'
}
// const filePath = "./data-test/image1.png"; ใช้คู่กับบรรทัด 52-55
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
        await page.waitForTimeout(500);    // รอ 0.5 วินาที
        await gototabInformation.gotoStockistPageByEditBtn();   //กดปุ่มดินสอ
    
    });
});

test.describe('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่งใน Tab ปิดการใช้งาน ได้สำเร็จ', async () => {
    
    test('TC001-ผู้ใช้งานแก้ไขข้อมูล Tab Menu ข้อมูลร้านค้า โดยแก้ข้อมูลทุก field และที่อยู่สำหรับการเรียกเก็บเงินจะต้องไม่อิงตามที่ตั้งร้านค้า', async ({ page }) => {
        
        const element = page.locator('//div[@class=\'del\']//img[1]'); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
        const InformationStockist = new TNTEditPage(page);

        await test.step('กด Tab ข้อมูลร้านค้า', async () => {
            await page.getByRole('button', { name: 'ข้อมูลร้านค้า' }).click();
        })
        await page.waitForTimeout(1500);
        await test.step('แก้ไขโลโก้ร้านค้า', async () => {
            if (await element.isVisible()) {    //ตรวจสอบว่ามีปุ่มลบไหม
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

        //section ข้อมูลผู้ลงทะเบียน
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
        await test.step('แก้ไขชื่อบัญชีรับเงิน', async () => {
            await InformationStockist.editBankAccountName(dataRegisInfo.BankAccountName);
        })
        await test.step('แก้ไขธนาคารบัญชีรับเงิน', async () => {
            await InformationStockist.editBankServiceProvider(dataRegisInfo.RegistrantSubdistrict); //ชื่อธนาคาร
        })
        await test.step('แก้ไขเลขบัญชีบัญชีรับเงิน', async () => {
            await InformationStockist.editBankAccountNo(dataRegisInfo.BankAccountNo);
        })
        // await page.waitForTimeout(2000);

        //Section ที่ตั้งร้านค้า
        await test.step('แก้ไขรหัสไปรษณีย์ ตำบล', async () => {
            await InformationStockist.editPostCode(dataStoreAddress.PostCode);
            await page.waitForTimeout(1000);
            await InformationStockist.editSubdistrict(dataStoreAddress.Subdistrict);
        });
        await test.step('แก้ไขที่อยู่', async () => {
            await InformationStockist.editAddress(dataStoreAddress.Address);
        });
        //await page.waitForTimeout(2000);

        //Section ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า
        await test.step('ที่อยู่สำหรับการเรียกเก็บเงินโดยไม่อิงตามที่ตั้งร้านค้า', async () => {
            await InformationStockist.checkbox(dataBillingAddress.BillingPostCode);
            await page.waitForTimeout(1000);
            await InformationStockist.editbillingPostCode(dataBillingAddress.BillingSubdistrict);
            await InformationStockist.editbillingAddress(dataBillingAddress.BillingAddress);
        });
        await test.step('กดบันทึกการแก้ไข', async () => {
            const save = new TNTEditPage(page);
            await page.waitForTimeout(500);
            await save.buttonSaveedit();
        })
    });

    // test ('TC002-ผู้ใช้งานแก้ไขข้อมูล Tab Menu เอกสารร้านค้าได้สำเร็จ', async ({ page }) => {

    //     await test.step('กด Tab Menu เอกสารร้านค้า', async () => {
    //         await page.getByRole('button', { name: 'เอกสารร้านค้า' }).click();
    //     })
    //     await test.step('แก้ไขไฟล์แนบบัตรประจำตัวประชาชน (ด้านหน้า)', async () => {
    //         const element = page.locator('.del > img').first();
    //         if (await element.isVisible()) {    //ตรวจสอบว่ามีปุ่มลบไหม
    //             await page.locator(`//div[@class=\'del\']//img[1]`).click();       //ถ้ามี กดปุ่มลบ
    //             await page.locator(`//button[text()='ลบ']`).click();           //กดปุ่มลบบน Modal
    //             const filePath = './../../data-test/image1.png';
    //             await page.setInputFiles('input[type=file]', filePath);
    //             await page.waitForTimeout(3000);
    //         } else {
    //             const filePath = './../../data-test/image1.png';
    //             await page.setInputFiles('input[type=file]', filePath);
    //             await page.waitForTimeout(2000);
    //         }
    //     })
    // })
    // await page.locator('.del > img').first().click();
    // await page.getByRole('button', { name: 'ลบ' }).click();
});
test.afterEach(async ({ page }) => {
    await test.step('Logout', async () => {
        await page.locator('app-nav-bar i').nth(2).click();
        await page.getByText('ออกจากระบบ').click();
        await page.getByRole('button', { name: 'ตกลง' }).click();
        
    })

});
>>>>>>> main

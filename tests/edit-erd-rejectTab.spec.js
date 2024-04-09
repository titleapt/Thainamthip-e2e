const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json'); 
const { eRDrejectTab } = require('../pageObject/tnt-eRD-page');



test.describe('แก้ไขข้อมูลร้านค้าแถบปฏิเสธ' , async () => {
    
    test.beforeEach('เข้าสู่ระบบทุกครั้ง' , async ({page}) => { 
        const   AdminLogin = new TNTLoginPage(page);

        await   AdminLogin.gotoLoginAdminPage();
        await   AdminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
    });
    
    
        test('แก้ไขข้อมูลทั้งหมดของร้านค้าถูกปฏิเสธเป็นอนุมัติและกดบันทึก สำเร็จ' , async ({ page }) => {   

            const   RejectTab = new eRDrejectTab(page);

        // await test.step('เข้าสู่ระบบAdmin' , async () => {
        //     await   AdminLogin.gotoLoginAdminPage();
        //     await   AdminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        // });

            await test.step('ไปยังแถบถูกปฏิเสธ' , async () => {
                await   RejectTab.gotoRejectTab();
                await   expect(page.getByText('ถูกปฏิเสธ')).toBeVisible();
                await   RejectTab.gotoRow();
        });  

            await test.step('เป็นสถานะเป็นอนุมัติ' , async () => {
                await   expect(page.getByTestId('status').getByRole('combobox')).toBeVisible();
                await   RejectTab.gotoChangeStatus();
                await   RejectTab.gotoWriteRemark();
        });

            await test.step('แก้ไขข้อมูลผู้ลงทะเบียน' , async () => {
                await   RejectTab.gotoEditCustomeInformation();

        });

            await test.step('แก้ไขข้อมูลร้านค้า'  , async () => {
                await   RejectTab.gotoEditStoreInformation();
        });

            await test.step('แก้ไขข้อมูลที่อยู่' , async () => {
                await   RejectTab.gotoEditAddress();

        });

            await test.step('กดบันทึก' , async () => {
                await   RejectTab.gotoSubmit();

        });

    });

});

    // test('แก้ไขข้อมูลที่อยู่จัดส่งเอกสารเป็นคนละที่กับที่อยู่จัดส่งของ สำเร็จ' , async () => {

    //     const   adminLogin = new TNTLoginPage(page);
    //     const   rejectTab = new eRDrejectTab(page);
    
    //     await test.step('เข้าสู่ระบบAdmin' , async () => {
    //         await   adminLogin.gotoLoginAdminPage();
    //         await   adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
    // });
            
    //     await test.step('ไปยังแถบถูกปฏิเสธ' , async () => {
    //         await   rejectTab.gotoRejectTab();
    //         await   expect(page.getByText('ถูกปฏิเสธ')).toBeVisible();
    //         await   rejectTab.gotoRow();

    // });
    //     await test.step('กดCheckboxออก' , async () => {
    //         await   rejectTab.gotoEditanotherAddress();

    // });
    //     await test.step('กดบันทึก' , async () => {
    //         await   rejectTab.gotoSubmit();

    // });
// });

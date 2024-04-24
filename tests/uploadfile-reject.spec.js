const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json'); 
const { eRDrejectTab } = require('../pageObject/tnt-eRD-rejecttab-page');
const { eRDuploadreject } = require('../pageObject/reject-upload-pic');



test.describe('อัพโหลดเอกสาร' , async() => {


    test.beforeEach('เข้าสู่ระบบทุกครั้ง' , async({page}) => {
        const LoginPage = new TNTLoginPage (page);

        await   LoginPage.gotoLoginAdminPage();
        await   LoginPage.loginAdminPage(users.adminERD.username, users.adminERD.password);
        
       
        
    });

    test('อัพโหลดเอกสารทั้งหมด สำเร็จ' , async({page}) => {
        const Rejected = new eRDrejectTab (page);
        const Document = new eRDuploadreject (page);
        

        await test.step('ไปที่แถบปฏิเสธและเลือกงานที่ต้องการเพิ่มเอกสาร' , async() => {
            await   Rejected.gotoRejectTab();
            await   expect(page.getByText('ถูกปฏิเสธ')).toBeVisible();
            await   Rejected.gotoRow();
        });  


        await test.step('กดแถบเอกสารร้านค้า' , async() => {
            await   Document.gotoDocument();
        
        });

        await test.step('อัพโหลดเอกสารบัตรประชาชน' , async() => {
            await   Document.gotouploadIDcard();
        });

        await test.step('อัพโหลดใบอนุญาตขายสุรา' , async() => {
            await   Document.gotouploadLiquorLicense();
        });

        await test.step('อัพโหลดใบอนุญาตขายบุหรี่' , async() => {
            await   Document.gotouploadTobaccoLicense();
        });

    });

});
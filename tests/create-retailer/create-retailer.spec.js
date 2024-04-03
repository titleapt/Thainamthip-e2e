const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { TNTCreateRetail } = require('../../pageObject/create-retailer'); 
const { users } = require('../../data-test/data.json');

test.describe('User สามารถสร้างร้านค้าได้ สำเร็จ', async () => {

    
    test('ERD เลือก สถานะเป็น "ดำเนินการ/ดราฟท์" และกรอก ข้อมูลบางส่วน', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        
        const createRetailer = new TNTCreateRetail(page);
        await createRetailer.gotoCreateRePage();
        await createRetailer.selectStatus();
        await createRetailer.fillRetailerInfo('COCOCOCO','natty','lastnut');
        await createRetailer.fillStoreInfo();
        await createRetailer.fillAddress1Info();
        // await createRetailer.chooseSameAd();
        // await createRetailer.subMitNew();
        //เหลือ expect ผลลัพ
 
    });
    // test('ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น "ดำเนินการ/ดราฟท์" และกรอก ข้อมูลครบถ้วน', async ({ page }) => {
    //     const adminLogin = new TNTLoginPage(page);
        
    //     await adminLogin.gotoLoginAdminPage();
    //     await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        
    //     const createRetailer = new TNTCreateRetail(page);
    //     await createRetailer.gotoCreateRePage();
    //     await createRetailer.selectStatus();
    //     await createRetailer.fillRetailerInfo();
    //     await createRetailer.fillStoreInfo();
    //     await createRetailer.fillAddress1Info();
    //     // await createRetailer.chooseSameAd();
    //     await createRetailer.fillAddressBill();
    //     // await createRetailer.subMitNew();
    //     //เหลือ expect ผลลัพ
 
    // });
    
    // test('ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น ดำเนินการ/ดราฟท์ และกดบันทึก', async ({ page }) => {
    //     const adminLogin = new TNTLoginPage(page);
        
    //     await adminLogin.gotoLoginAdminPage();
    //     await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        
    //     const createRetailer = new TNTCreateRetail(page);
    //     await createRetailer.gotoCreateRePage();
    //     await createRetailer.selectStatus();
       
    //     await createRetailer.subMitNew();
    // });
    // test('ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น อนุมัติ และกรอก ข้อมูลครบถ้วน', async ({ page }) => {
    //     //
    // });

});
    




   



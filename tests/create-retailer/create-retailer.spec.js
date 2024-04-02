const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');
const { TNTCreateRetail } = require('../../pageObject/create-retailer'); 
const { users } = require('../../data-test/data.json');


    test('สามารถ สร้างร้านค้าปลีก ได้สำเร็จ', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        
        const createRetailer = new TNTCreateRetail(page);
        await createRetailer.gotoCreateRePage();
        await createRetailer.fillAllStatus();
        
    });





   



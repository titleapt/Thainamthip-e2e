const { test, expect } = require("@playwright/test");
const { CouponPage } = require("../../../pageObject/oa1/coupon");
const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
const { users } = require("../../../data-test/data.json");
const { TNTErdPage } = require("../../../pageObject/allCase/tnt-erd-page");
const { AdminPage } = require("../../../pageObject/oa1/admin-page");

test.describe("ผู้ใช้ต้องการใช้งานที่แท็ปคูปอง", async () => {
    test("ผู้ใช้ต้องการใช้งานที่แท็ปคูปอง", async ({page}) => {
        const LoginPage = new TNTLoginPage(page);
        const coupon = new CouponPage(page);
        const adminOA = new AdminPage(page);
        await LoginPage.gotoLoginAdminPage();
        await LoginPage.loginAdminPage(
        users.adminOA1.username,
        users.adminOA1.password
        );
        
    
        await test.step("กรณีแก้ไขวันสุดท้ายที่สามารถใช้งานจากคูปองที่เริ่มใช้ไปแล้ว", async () => {

            await coupon.gotoTabCoupon();
            await coupon.chooseCouponEditByStatus('ใช้ได้');
            await page.waitForTimeout(1000);
            await coupon.selectEndDate();
            await coupon.fillMonth("10");
            await coupon.fillYear("2025");
            await coupon.fillDate("15");
            await coupon.pressSubmit();
        });


        await test.step("กรณีแก้ไข Number of use ", async () => {
            await coupon.chooseCouponEditByStatus('ใช้ได้');
            await coupon.fillNumberOfUse("1")
            await coupon.pressSubmit();
        });

        await test.step("กรณีแก้ไขจำนวนผู้ใช้", async () => {

            await coupon.chooseCouponEditByStatus('ใช้ได้');
            await coupon.fillQuotaLimit("1000");
            await coupon.pressSubmit();

        });
        await test.step("กรณี เปิด toggle", async () => {

            await adminOA.chooseTabClose();
            await coupon.clickToggle();
        });
        await test.step("กรณี ปิด toggle", async () => {

            await adminOA.chooseTabOpen();
            await coupon.clickToggle();
        });
    });

});
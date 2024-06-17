const { test, expect } = require("@playwright/test");
const { CouponPage } = require("../../../pageObject/oa1/coupon");
const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
const { users } = require("../../../data-test/data.json");
const { TNTErdPage } = require("../../../pageObject/allCase/tnt-erd-page");
test.describe('เพิ่มคูปองไม่สำเร็จ' , async() => {


    test('กรณีเพิ่มคูปองไม่สำเร็จ' , async({page}) => {

        const LoginPageAura = new TNTLoginPage(page);
        const coupon = new CouponPage(page);
        const expect = new TNTErdPage(page);

        await test.step('ล็อคอินเข้าสู่ระบบด้วยUSER OA', async() =>{
            await LoginPageAura.gotoLoginAdminPage();
            await LoginPageAura.loginAdminPage(
              users.adminOA1.username,
              users.adminOA1.password
            );
        });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่กรอกรหัสคูปอง', async() => {

            await coupon.gotoTabCoupon();
            await coupon.addNewCoupon();
            await coupon.fillMinimumOrder("5");
            await coupon.selectRadioPercent();
            await coupon.fillDiscountPercent("10");
            await coupon.fillDiscountPercentMaxBath("1000");
            await coupon.selectStartDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2024");
            await coupon.fillDate("14");
            await coupon.fillStartHr("03");
            await coupon.fillStartMin("09");
            await coupon.selectEndDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("14");
            await coupon.fillEndHr("02");
            await coupon.fillEndMin("05");
            await coupon.fillNumberOfUse("5");
            await coupon.fillQuotaLimit("10");
            await coupon.selectRadioAllRetailer();
            await coupon.selectRadioAllProduct();
            await coupon.pressSubmit();
            await expect.checkErrorTx("กรุณากรอกข้อมูล");

            await coupon.gotoTabCoupon();
        });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่เลือกอัตราการลด' , async() => {

            await coupon.addNewCoupon();
            await coupon.selectRadioPercent();
            await coupon.fillIdCoupon("TESTFAILED1");
            await coupon.fillMinimumOrder("5");
            await page.waitForTimeout(1000);
            await coupon.selectStartDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2024");
            await coupon.fillDate("14");
            await coupon.fillStartHr("03");
            await coupon.fillStartMin("09");
            await coupon.selectEndDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("14");
            await coupon.fillEndHr("02");
            await coupon.fillEndMin("05");
            await coupon.fillNumberOfUse("5");
            await coupon.fillQuotaLimit("10");
            await coupon.selectRadioAllRetailer();
            await coupon.selectRadioAllProduct();
            await coupon.pressSubmit();
            await expect.checkErrorTx("กรุณากรอกข้อมูล");

            await coupon.gotoTabCoupon();


        });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่กรอกข้อมูลเปอเซนต์' , async() => {

            await coupon.addNewCoupon();
            await coupon.fillIdCoupon("TESTFAILED1");
            await coupon.fillMinimumOrder("5");
            await coupon.selectRadioPercent();
            await coupon.fillDiscountPercentMaxBath("1000");
            await page.waitForTimeout(1000);
            await coupon.selectStartDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2024");
            await coupon.fillDate("14");
            await coupon.fillStartHr("03");
            await coupon.fillStartMin("09");
            await coupon.selectEndDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("14");
            await coupon.fillEndHr("02");
            await coupon.fillEndMin("05");
            await coupon.fillNumberOfUse("5");
            await coupon.fillQuotaLimit("10");
            await coupon.selectRadioAllRetailer();
            await coupon.selectRadioAllProduct();
            await coupon.pressSubmit();
            await expect.checkErrorTx("กรุณากรอกข้อมูล");

            await coupon.gotoTabCoupon();

        });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่กรอกจำนวนหน่วย(บาท)' , async() => {

        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST1");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await page.waitForTimeout(1000);
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();
        await expect.checkErrorTx("กรุณากรอกข้อมูล");

        await coupon.gotoTabCoupon();

        });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่กรอกจำนวนการใช้งานต่อผู้ใช้' , async() => {

            await coupon.addNewCoupon();
            await coupon.fillIdCoupon("TEST1");
            await coupon.fillMinimumOrder("3");
            await coupon.selectRadioPercent();
            await coupon.fillDiscountPercent("10");
            await coupon.fillDiscountPercentMaxBath("1000");
            await page.waitForTimeout(1000);
            await coupon.selectStartDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("13");
            await coupon.fillStartHr("03");
            await coupon.fillStartMin("09");
            await coupon.selectEndDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("13");
            await coupon.fillEndHr("02");
            await coupon.fillEndMin("05");
            await coupon.fillQuotaLimit("10");
            await coupon.selectRadioAllRetailer();
            await coupon.selectRadioAllProduct();
            await coupon.pressSubmit();
            await expect.checkErrorTx("กรุณากรอกข้อมูล");
    
            await coupon.gotoTabCoupon();
    
            });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่กรอกจำนวนการใช้งานทั้งหมด' , async() => {

            await coupon.addNewCoupon();
            await coupon.fillIdCoupon("TEST1");
            await coupon.fillMinimumOrder("3");
            await coupon.selectRadioPercent();
            await coupon.fillDiscountPercent("10");
            await coupon.fillDiscountPercentMaxBath("1000");
            await page.waitForTimeout(1000);
            await coupon.selectStartDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("13");
            await coupon.fillStartHr("03");
            await coupon.fillStartMin("09");
            await coupon.selectEndDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("13");
            await coupon.fillEndHr("02");
            await coupon.fillEndMin("05");
            await coupon.fillNumberOfUse("5");
            await coupon.selectRadioAllRetailer();
            await coupon.selectRadioAllProduct();
            await coupon.pressSubmit();
            await expect.checkErrorTx("กรุณากรอกข้อมูล");
        
                await coupon.gotoTabCoupon();
        
                });

        await test.step('กรณีเพิ่มคูปองกรอกข้อมูลอื่นแต่ไม่เปลี่ยนวันที่หมดอายุ' , async() => {

            await coupon.addNewCoupon();
            await coupon.fillIdCoupon("TEST1");
            await coupon.fillMinimumOrder("3");
            await coupon.selectRadioPercent();
            await coupon.fillDiscountPercent("10");
            await coupon.fillDiscountPercentMaxBath("1000");
            await page.waitForTimeout(1000);
            await coupon.selectStartDate();
            await coupon.fillMonth("7");
            await coupon.fillYear("2025");
            await coupon.fillDate("13");
            await coupon.fillStartHr("03");
            await coupon.fillStartMin("09");
            await coupon.fillNumberOfUse("5");
            await coupon.fillQuotaLimit("10");
            await coupon.selectRadioAllRetailer();
            await coupon.selectRadioAllProduct();
            await coupon.pressSubmit();
            await expect.checkErrorTx("กรุณากรอกข้อมูล");
        
                await coupon.gotoTabCoupon();
            
        });
    });

});

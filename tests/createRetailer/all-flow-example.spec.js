const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { FetchOTPAndFill } = require("../../pageObject/otp-aura");
const { users } = require("../../data-test/data.json");
const { log } = require("console");


test.describe("Case : User สามารถสร้างร้านค้าได้ สำเร็จ", async () => {
    test("User สามารถสร้างร้านค้าได้ สำเร็จ", async ({ page }) => {
  
      const dataTest = {
        ShopName: "AllShopTest-1",
        firstName: "Jame",
        lastName: "smith",
        idTax: "1320701349693",
        // mobileNo: "0629222222",
        // mobileSec: "0930213096",
        email: "cake@odds.team",
        cusType: "TT-DS",
        storeType: "ร้านเบ็ดเตล็ด",
        openHours: "01",
        openMin: "01",
        closeH: "08",
        closeM: "08",
        postCode: "74110",
        subdistrict: "ตลาดกระทุ่มแบน",
        address: "39/3",
        billpoCode: "74110",
        billsubdistrict: "คลองมะเดื่อ",
        billaddress: "49/3 หมู่ 3",
      };
    //   1.ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดย
      await test.step(" CASE : ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น Approve และกรอก ข้อมูลครบถ้วน", async () => {
        const adminLogin = new TNTLoginPage(page);

        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(
          users.adminERD.username,
          users.adminERD.password
        );

        const createRetailer = new TNTCreateRetail(page);
        await createRetailer.gotoCreateRePage();
        await createRetailer.selectApprove();
        await createRetailer.fillShopNme(dataTest.ShopName);
        await createRetailer.fillFirstNme(dataTest.firstName);
        await createRetailer.fillLastNme(dataTest.lastName);
  
        await createRetailer.fillidTax(dataTest.idTax);

        const fetchOTP = new FetchOTPAndFill(page);
        var phoneNumber = fetchOTP.randomPhoneNumber(10);
        await createRetailer.fillMoblie();
        await createRetailer.fillMoblieSec(phoneNumber);
        await createRetailer.fillEmail(dataTest.email);
  
        await createRetailer.fillStoreInfo(
            "TT-DS",
            "ร้านเบ็ดเตล็ด"
        );
        await createRetailer.fillOpenTime("08", "01");
        await createRetailer.fillCloseTime("10", "01");
        await createRetailer.fillDayWork("อา");
        await createRetailer.fillDayWork("อ");
        await createRetailer.fillDayWork("จ");
  
        await createRetailer.fillPostCode_1(dataTest.postCode);
        await createRetailer.fillSubDistrict_1(dataTest.subdistrict);
        await createRetailer.fillAddress_1(dataTest.address);
  
        // await createRetailer.chooseSameAd();
        await createRetailer.fillPostCode_2(dataTest.billpoCode);
        await createRetailer.fillSubDistrict_2(dataTest.billsubdistrict);
        await createRetailer.fillAddress_2(dataTest.billaddress);
  
        await createRetailer.subMitNew();
        await createRetailer.backToHomePAge();
        //เหลือ expect ผลลัพ
        await page.getByText('อนุมัติแล้ว').click();
        await expect(page.getByRole('cell', { name: '0930213096' })).toBeVisible();
      });
      await test.step(" CASE : ร้านค้าปลีก Login by OTP", async () => {
        const fetchOTP = new FetchOTPAndFill(page);
        await page.goto('https://tnt-retailer-dev.odd.works/');
        // await page.getByRole('button', { name: 'notFound ร้านค้าปลีก ค้นหาและทำการสั่งซื้อสินค้าที่คุณต้องการ' }).click();
        // await page.getByLabel('หมายเลขโทรศัพท์มือถือ*').click();
        // await page.getByLabel('หมายเลขโทรศัพท์มือถือ*').fill('0909999999');
        // await page.getByRole('button', { name: 'ถัดไป' }).click();
        // await page.waitForTimeout(1000);
        // await fetchOTP.fillOTPByNum('0909999999');
        // await page.getByRole('button', { name: 'ยืนยัน' }).click();
        await fetchOTP.abc(10);
        

       
      });
    
    
    });
});

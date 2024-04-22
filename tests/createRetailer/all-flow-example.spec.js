const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { users } = require("../../data-test/data.json");


test.describe("Case : User สามารถสร้างร้านค้าได้ สำเร็จ", async () => {
    test("User สามารถสร้างร้านค้าได้ สำเร็จ", async ({ page }) => {
  
      const dataTest = {
        ShopName: "ธงฟ้า-2",
        firstName: "นรง",
        lastName: "นามสมมุติ",
        idTax: "13202030000",
        mobileNo: "0944444444",
        mobileSec: "0844444444",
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
        billaddress: "21/1 หมู่ 1",
      };
      //4 ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น อนุมัติ และกรอก ข้อมูลครบถ้วน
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
        await createRetailer.fillMoblie(dataTest.mobileNo);
        await createRetailer.fillMoblieSec(dataTest.mobileSec);
        await createRetailer.fillEmail(dataTest.email);
  
        await createRetailer.fillStoreInfo(
          data1.cusType,
          data1.storeType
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
      });

    });
});

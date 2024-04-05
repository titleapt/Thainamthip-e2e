const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { users } = require("../../data-test/data.json");

const testData_1 = {
  ShopName: "COcocake",
  firstName: "nongcake",
  lastName: "bundsawat",
  idTax: "1320202020202",
  mobileNo: "0987878799",
  mobileSec: "0959994444",
  email: "cake@odds.team",
  cusType: "TT-DS",
  storeType: "ร้านเบ็ดเตล็ด",
  openHours: "02",
  openMin: "02",
  closeH: "01",
  closeM: "01",
  postCode: "74110",
  subdistrict: "ตลาดกระทุ่มแบน",
  address: "39/3",
  billpoCode: "74110",
  billsubdistrict: "คลองมะเดื่อ",
  billaddress: "9999 หมู่ 3",
};

const testData_2 = {
  ShopName: "ธงฟ้า",
  firstName: "นรง",
  lastName: "นามสมมุติ",
  idTax: "13202030000",
  mobileNo: "0111111111",
  mobileSec: "0222222222",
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

test.describe("Case : User สามารถสร้างร้านค้าได้ สำเร็จ", async () => {
  test("User สามารถสร้างร้านค้าได้ สำเร็จ", async ({ page }) => {
    //1 ไม่กรอก bill address
    await test.step("ERD เลือก 'Pending' และกรอก ข้อมูลบางส่วน", async () => {
      const adminLogin = new TNTLoginPage(page);

      await adminLogin.gotoLoginAdminPage();
      await adminLogin.loginAdminPage(
        users.adminERD.username,
        users.adminERD.password
      );

      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();
    
      await createRetailer.fillShopNme(testData_1.ShopName);
      await createRetailer.fillFirstNme(testData_1.firstName);
      await createRetailer.fillLastNme(testData_1.lastName);
      await createRetailer.fillidTax(testData_1.idTax);
      await createRetailer.fillMoblie(testData_1.mobileNo);
      await createRetailer.fillMoblieSec(testData_1.mobileSec);
      await createRetailer.fillEmail(testData_1.email);

      await createRetailer.fillStoreInfo(
        testData_1.cusType,
        testData_1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("พ");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("พฤ");
      //address
      await createRetailer.fillPostCode_1(testData_1.postCode);
      await createRetailer.fillSubDistrict_1(testData_1.subdistrict);
      await createRetailer.fillAddress_1(testData_1.address);
      // await createRetailer.chooseSameAd();

      // await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
    });
    //2 กรอกครบ
    await test.step("ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น 'Pending' และกรอก ข้อมูลครบถ้วน", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();
      await createRetailer.fillShopNme(testData_2.ShopName);
      await createRetailer.fillFirstNme(testData_2.firstName);
      await createRetailer.fillLastNme(testData_2.lastName);
      await createRetailer.fillidTax(testData_2.idTax);
      await createRetailer.fillMoblie(testData_2.mobileNo);
      await createRetailer.fillMoblieSec(testData_2.mobileSec);
      await createRetailer.fillEmail(testData_2.email);

      await createRetailer.fillStoreInfo(
        testData_1.cusType,
        testData_1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("พ");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("พฤ");

      await createRetailer.fillPostCode_1(testData_2.postCode);
      await createRetailer.fillSubDistrict_1(testData_2.subdistrict);
      await createRetailer.fillAddress_1(testData_2.address);
      // await createRetailer.chooseSameAd();

      await createRetailer.fillPostCode_2(testData_2.billpoCode);
      await createRetailer.fillSubDistrict_2(testData_2.billsubdistrict);
      await createRetailer.fillAddress_2(testData_2.billaddress);

      // await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
    });
    //3
    await test.step("ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือกเพียง สถานะ Pending และกดบันทึก", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();

      // await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
    });
    //4
    await test.step("ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น Approve และกรอก ข้อมูลครบถ้วน", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectApprove();
      await createRetailer.fillShopNme(testData_1.ShopName);
      await createRetailer.fillFirstNme(testData_1.firstName);
      await createRetailer.fillLastNme(testData_1.lastName);

      await createRetailer.fillidTax(testData_1.idTax);
      await createRetailer.fillMoblie(testData_1.mobileNo);
      await createRetailer.fillMoblieSec(testData_1.mobileSec);
      await createRetailer.fillEmail(testData_1.email);

      await createRetailer.fillStoreInfo(
        testData_1.cusType,
        testData_1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("อา");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("จ");

      await createRetailer.fillPostCode_1(testData_1.postCode);
      await createRetailer.fillSubDistrict_1(testData_1.subdistrict);
      await createRetailer.fillAddress_1(testData_1.address);

      // await createRetailer.chooseSameAd();
      await createRetailer.fillPostCode_2(testData_1.billpoCode);
      await createRetailer.fillSubDistrict_2(testData_1.billsubdistrict);
      await createRetailer.fillAddress_2(testData_1.billaddress);

      // await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
      //เหลือ expect ผลลัพ
    });
    //5
    await test.step("เพิ่มร้านค้าปลีก กรอกข้อมูลครบ แล้วกดปุ่มยกเลิก", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectApprove();
      
      await createRetailer.fillShopNme(testData_1.ShopName);
      await createRetailer.fillFirstNme(testData_1.firstName);
      await createRetailer.fillLastNme(testData_1.lastName);

      await createRetailer.fillidTax(testData_1.idTax);
      await createRetailer.fillMoblie(testData_1.mobileNo);
      await createRetailer.fillMoblieSec(testData_1.mobileSec);
      await createRetailer.fillEmail(testData_1.email);

      await createRetailer.fillStoreInfo(
        testData_1.cusType,
        testData_1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("พ");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("พฤ");

      await createRetailer.fillPostCode_1(testData_1.postCode);
      await createRetailer.fillSubDistrict_1(testData_1.subdistrict);
      await createRetailer.fillAddress_1(testData_1.address);
      // await createRetailer.chooseSameAd();

      await createRetailer.notSubmit();
      // await createRetailer.subMitNew();
      //เหลือ expect ผลลัพ
    });
  });
});

const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { users } = require("../../data-test/data.json");

const data1 = {
  ShopName: "COcocake-1",
  firstName: "nongcake",
  lastName: "bundsawat",
  idTax: "1320202020202",
  mobileNo: "0963620314",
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

const data2 = {
  ShopName: "ธงฟ้า",
  firstName: "นรง",
  lastName: "นามสมมุติ",
  idTax: "13202030000",
  mobileNo: "0922222222",
  mobileSec: "0822222222",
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

    //1 ERD เพิ่มข้อมูลร้านค้า โดยเลือก สถานะเป็น ดำเนินการ/ดราฟท์ และกรอก ข้อมูลบางส่วน [ ไม่กรอก bill address ]
    await test.step(" CASE : ERD เลือก 'Pending' และกรอก ข้อมูลบางส่วน", async () => {
      const adminLogin = new TNTLoginPage(page);

      await adminLogin.gotoLoginAdminPage();
      await adminLogin.loginAdminPage(
        users.adminERD.username,
        users.adminERD.password
      );

      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();
    
      await createRetailer.fillShopNme(data1.ShopName);
      await createRetailer.fillFirstNme(data1.firstName);
      await createRetailer.fillLastNme(data1.lastName);
      await createRetailer.fillidTax(data1.idTax);
      await createRetailer.fillMoblie(data1.mobileNo);
      await createRetailer.fillMoblieSec(data1.mobileSec);
      await createRetailer.fillEmail(data1.email);

      await createRetailer.fillStoreInfo(
        data1.cusType,
        data1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("พ");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("พฤ");
      //address
      await createRetailer.fillPostCode_1(data1.postCode);
      await createRetailer.fillSubDistrict_1(data1.subdistrict);
      await createRetailer.fillAddress_1(data1.address);
      // await createRetailer.chooseSameAd();

      await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
    });

    //2 ERD เพิ่มข้อมูลร้านค้า โดยเลือก สถานะเป็น ดำเนินการ/ดราฟท์ และกรอก ข้อมูลครบถ้วน
    await test.step(" CASE : ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น 'Pending' และกรอก ข้อมูลครบถ้วน", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();
      await createRetailer.fillShopNme(data2.ShopName);
      await createRetailer.fillFirstNme(data2.firstName);
      await createRetailer.fillLastNme(data2.lastName);
      await createRetailer.fillidTax(data2.idTax);
      await createRetailer.fillMoblie(data2.mobileNo);
      await createRetailer.fillMoblieSec(data2.mobileSec);
      await createRetailer.fillEmail(data2.email);

      await createRetailer.fillStoreInfo(
        data1.cusType,
        data1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("พ");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("พฤ");

      await createRetailer.fillPostCode_1(data2.postCode);
      await createRetailer.fillSubDistrict_1(data2.subdistrict);
      await createRetailer.fillAddress_1(data2.address);
      // await createRetailer.chooseSameAd();

      await createRetailer.fillPostCode_2(data2.billpoCode);
      await createRetailer.fillSubDistrict_2(data2.billsubdistrict);
      await createRetailer.fillAddress_2(data2.billaddress);

      await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
    });
    //3 ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น ดำเนินการ/ดราฟท์ และกดบันทึก
    await test.step(" CASE : ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือกเพียง สถานะ Pending และกดบันทึก", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();

      await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
    });
    
    const data4 = {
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
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectApprove();
      await createRetailer.fillShopNme(data4.ShopName);
      await createRetailer.fillFirstNme(data4.firstName);
      await createRetailer.fillLastNme(data4.lastName);

      await createRetailer.fillidTax(data4.idTax);
      await createRetailer.fillMoblie(data4.mobileNo);
      await createRetailer.fillMoblieSec(data4.mobileSec);
      await createRetailer.fillEmail(data4.email);

      await createRetailer.fillStoreInfo(
        data1.cusType,
        data1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("อา");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("จ");

      await createRetailer.fillPostCode_1(data4.postCode);
      await createRetailer.fillSubDistrict_1(data4.subdistrict);
      await createRetailer.fillAddress_1(data4.address);

      // await createRetailer.chooseSameAd();
      await createRetailer.fillPostCode_2(data4.billpoCode);
      await createRetailer.fillSubDistrict_2(data4.billsubdistrict);
      await createRetailer.fillAddress_2(data4.billaddress);

      await createRetailer.subMitNew();
      await createRetailer.backToHomePAge();
      //เหลือ expect ผลลัพ
    });
    //5 เพิ่มร้านค้าปลีก กรอกข้อมูลครบ แล้วกดปุ่มยกเลิก
    const data5 = {
      ShopName: "ธงฟ้า-3",
      firstName: "นรง",
      lastName: "นามสมมุติ",
      idTax: "13202030000",
      mobileNo: "0955555555",
      mobileSec: "0855555555",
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
    await test.step(" CASE : เพิ่มร้านค้าปลีก กรอกข้อมูลครบ แล้วกดปุ่มยกเลิก", async () => {
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectApprove();
      
      await createRetailer.fillShopNme(data5.ShopName);
      await createRetailer.fillFirstNme(data5.firstName);
      await createRetailer.fillLastNme(data5.lastName);

      await createRetailer.fillidTax(data5.idTax);
      await createRetailer.fillMoblie(data5.mobileNo);
      await createRetailer.fillMoblieSec(data5.mobileSec);
      await createRetailer.fillEmail(data5.email);

      await createRetailer.fillStoreInfo(
        data1.cusType,
        data1.storeType
      );
      await createRetailer.fillOpenTime("08", "01");
      await createRetailer.fillCloseTime("10", "01");
      await createRetailer.fillDayWork("พ");
      await createRetailer.fillDayWork("อ");
      await createRetailer.fillDayWork("พฤ");

      await createRetailer.fillPostCode_1(data5.postCode);
      await createRetailer.fillSubDistrict_1(data5.subdistrict);
      await createRetailer.fillAddress_1(data5.address);
      // await createRetailer.chooseSameAd();

      // await createRetailer.notSubmit();
      await createRetailer.subMitNew();
      //เหลือ expect ผลลัพ
    });
  });
});

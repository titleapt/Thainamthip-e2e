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

test.describe("Case : User สามารถสร้างร้านค้า ไม่สำเร็จ", async () => {
  test("User สามารถสร้างร้านค้า ไม่ สำเร็จ", async ({ page }) => {
    //4 ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น อนุมัติ และกรอก ข้อมูลครบถ้วน
    await test.step(" CASE : ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น Approve และไม่กรอกข้อมูล", async () => {
      const adminLogin = new TNTLoginPage(page);

      await adminLogin.gotoLoginAdminPage();
      await adminLogin.loginAdminPage(
        users.adminERD.username,
        users.adminERD.password
      );
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectApprove();

      await createRetailer.subMitNew();
    //   await createRetailer.backToHomePAge();
      //เหลือ expect ผลลัพ
    });
  });
});

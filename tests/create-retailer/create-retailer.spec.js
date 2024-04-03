const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { users } = require("../../data-test/data.json");

const testData_1 = {
  ShopName: "COcocake",
  firstName: "nongcake",
  lastName: "bundsawat",
  idTax: "1320202020202",
  mobileNo: "0958688888",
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

test.beforeEach("suite setup", async ({ page }) => {
  const adminLogin = new TNTLoginPage(page);

  await adminLogin.gotoLoginAdminPage();
  await adminLogin.loginAdminPage(
    users.adminERD.username,
    users.adminERD.password
  );

  test.describe("User สามารถสร้างร้านค้าได้ สำเร็จ", async () => {
    test('ERD เลือก สถานะเป็น "ดำเนินการ/ดราฟท์" และกรอก ข้อมูลบางส่วน', async ({
      page,
    }) => {
      //   const adminLogin = new TNTLoginPage(page);

      //   await adminLogin.gotoLoginAdminPage();
      //   await adminLogin.loginAdminPage(
      //       users.adminERD.username,
      //       users.adminERD.password
      //   );

      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();
      await createRetailer.fillRetailerInfo(
        testData_1.ShopName,
        testData_1.firstName,
        testData_1.lastName,
        testData_1.idTax,
        testData_1.mobileNo,
        testData_1.mobileSec,
        testData_1.email
      );
      await createRetailer.fillStoreInfo(
        testData_1.cusType,
        testData_1.storeType,
        testData_1.openHours,
        testData_1.openMin,
        testData_1.closeH,
        testData_1.closeM
      );
      await createRetailer.fillAddress1Info(
        testData_1.postCode,
        testData_1.subdistrict,
        testData_1.address
      );
      // await createRetailer.chooseSameAd();
      await createRetailer.subMitNew();
      //เหลือ expect ผลลัพ
    });

    test('ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น "ดำเนินการ/ดราฟท์" และกรอก ข้อมูลครบถ้วน', async ({
      page,
    }) => {
      //   const adminLogin = new TNTLoginPage(page);

      //   await adminLogin.gotoLoginAdminPage();
      //   await adminLogin.loginAdminPage(
      //       users.adminERD.username,
      //       users.adminERD.password
      //   );

      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectPending();
      await createRetailer.fillRetailerInfo(
        testData_1.ShopName,
        testData_1.firstName,
        testData_1.lastName,
        testData_1.idTax,
        testData_1.mobileNo,
        testData_1.mobileSec,
        testData_1.email
      );
      await createRetailer.fillStoreInfo(
        testData_1.cusType,
        testData_1.storeType,
        testData_1.openHours,
        testData_1.openMin,
        testData_1.closeH,
        testData_1.closeM
      );
      await createRetailer.fillAddress1Info(
        testData_1.postCode,
        testData_1.subdistrict,
        testData_1.address
      );
      // await createRetailer.chooseSameAd();
      await createRetailer.fillAddressBill(
        testData_1.billpoCode,
        testData_1.billsubdistrict,
        testData_1.billaddress
      );
      // await createRetailer.subMitNew();
      //เหลือ expect ผลลัพ
    });
  });
  //   test('ERD เพิ่มข้อมูลร้านค้า สำเร็จ โดยเลือก สถานะเป็น ดำเนินการ/ดราฟท์ และกดบันทึก', async ({ page }) => {
  //       const adminLogin = new TNTLoginPage(page);

  //       await adminLogin.gotoLoginAdminPage();
  //       await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);

  //       const createRetailer = new TNTCreateRetail(page);
  //       await createRetailer.gotoCreateRePage();
  //       await createRetailer.selectPending();

  //       // await createRetailer.subMitNew();
  //   });
  //   test("ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น อนุมัติ และกรอก ข้อมูลครบถ้วน", async ({
  //     page,
  //   }) => {
  //     const adminLogin = new TNTLoginPage(page);

  //     await adminLogin.gotoLoginAdminPage();
  //     await adminLogin.loginAdminPage(
  //       users.adminERD.username,
  //       users.adminERD.password
  //     );

  //     const createRetailer = new TNTCreateRetail(page);
  //     await createRetailer.gotoCreateRePage();
  //     await createRetailer.selectApprove();
  //     await createRetailer.fillRetailerInfo(
  //       testData_1.ShopName,
  //       testData_1.firstName,
  //       testData_1.lastName,
  //       testData_1.idTax,
  //       testData_1.mobileNo,
  //       testData_1.mobileSec,
  //       testData_1.email
  //     );
  //     await createRetailer.fillStoreInfo(
  //       testData_1.cusType,
  //       testData_1.storeType,
  //       testData_1.openHours,
  //       testData_1.openMin,
  //       testData_1.closeH,
  //       testData_1.closeM
  //     );
  //     await createRetailer.fillAddress1Info(
  //       testData_1.postCode,
  //       testData_1.subdistrict,
  //       testData_1.address
  //     );
  //     // await createRetailer.chooseSameAd();
  //     await createRetailer.fillAddressBill(
  //       testData_1.billpoCode,
  //       testData_1.billsubdistrict,
  //       testData_1.billaddress
  //     );
  //     // await createRetailer.notSubmit();
  //     await createRetailer.subMitNew();
  //     //เหลือ expect ผลลัพ
  //   });
  //   test("เพิ่มร้านค้าปลีก กรอกข้อมูลครบ แล้วกดปุ่มยกเลิก", async ({
  //     page,
  //   }) => {
  //     const adminLogin = new TNTLoginPage(page);

  //     await adminLogin.gotoLoginAdminPage();
  //     await adminLogin.loginAdminPage(
  //       users.adminERD.username,
  //       users.adminERD.password
  //     );

  //     const createRetailer = new TNTCreateRetail(page);
  //     await createRetailer.gotoCreateRePage();
  //     await createRetailer.selectApprove();
  //     await createRetailer.fillRetailerInfo(
  //       testData_1.ShopName,
  //       testData_1.firstName,
  //       testData_1.lastName,
  //       testData_1.idTax,
  //       testData_1.mobileNo,
  //       testData_1.mobileSec,
  //       testData_1.email
  //     );
  //     await createRetailer.fillStoreInfo(
  //       testData_1.cusType,
  //       testData_1.storeType,
  //       testData_1.openHours,
  //       testData_1.openMin,
  //       testData_1.closeH,
  //       testData_1.closeM
  //     );
  //     await createRetailer.fillAddress1Info(
  //       testData_1.postCode,
  //       testData_1.subdistrict,
  //       testData_1.address
  //     );
  //     // await createRetailer.chooseSameAd();
  //     await createRetailer.fillAddressBill(
  //       testData_1.billpoCode,
  //       testData_1.billsubdistrict,
  //       testData_1.billaddress
  //     );
  //     await createRetailer.notSubmit();
  //     // await createRetailer.subMitNew();
  //     //เหลือ expect ผลลัพ
  //   });
});

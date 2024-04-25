const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { users } = require("../../data-test/data.json");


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
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.gotoCreateRePage();
    //   await createRetailer.selectApprove();

    //   await createRetailer.subMitNew();
    //   await createRetailer.checkErrorById("retailerName", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("firstName", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("lastName", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("mobilePhoneNumber","กรุณากรอกข้อมูล");

    //   await createRetailer.checkErrorById("customerTypeId", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("storeTypeId", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("startHours", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("startMin", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("endHours", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("endMin", "กรุณากรอกข้อมูล");

    //   await createRetailer.checkErrorById("postCode", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("subdistrict", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("district", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("province", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("address", "กรุณากรอกข้อมูล");

    //   await createRetailer.checkErrorById("billingPostCode", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("billingSubdistrict","กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("billingDistrict", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
    //   await createRetailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
    //   await createRetailer.backToHomePAge();
    });
    // await test.step("User ไม่สามารถกรอกหมายเลขโทรศัพท์ซ้ำเบอร์ที่มีอยู่ในระบบได้", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.gotoCreateRePage();
    //   await createRetailer.selectApprove();
    //   await createRetailer.fillMoblie("0958688888");
    //   await createRetailer.checkErrorTx("หมายเลขโทรศัพท์มือถือนี้ถูกใช้ไปแล้ว");
    // });
    // await test.step("User ไม่สามารถเพิ่มเลขภาษีอากรน้อยกว่า 13 หลักได้", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.fillidTax("123");
    //   await createRetailer.subMitNew();
    //   await createRetailer.checkErrorTx(
    //     "จำนวนตัวเลขหรือตัวอักษรขั้นต่ำ 13 ตัว"
    //   );
    // });
    // await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์น้อยกว่า 10 หลักได้", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.fillMoblie("09000");
    //   await createRetailer.subMitNew();
    //   await createRetailer.checkErrorTx(
    //     "จำนวนตัวเลขหรือตัวอักษรขั้นต่ำ 10 ตัว"
    //   );
    // });
    // await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์สำรองน้อยกว่า 10 หลักได้", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.fillMoblieSec("08123");
    //   await createRetailer.subMitNew();
    //   await createRetailer.checkErrorById(
    //     "secondaryPhoneNumber",
    //     "จำนวนตัวเลขหรือตัวอักษรขั้นต่ำ 10 ตัว"
    //   );
    // });

    // await test.step("User ไม่สามารถเพิ่มอีเมลไม่ถูกต้อง", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.fillEmail("jjjjj");
    //   await createRetailer.subMitNew();
    //   await createRetailer.checkErrorTx("กรุณาตรวจสอบอีเมล");
    // });
    // await test.step("User ไม่สามารถ กรอกเวลาเปิด-ปิดร้านค้าเป็นเวลาเดียวกันได้", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.fillOpenTime("02", "02");
    //   await createRetailer.fillCloseTime("02", "02");
    //   await createRetailer.subMitNew();
    //   await createRetailer.checkErrorTx("เวลาปิดซ้ำกับเวลาเปิด");
    // });
    // await test.step("User ไม่สามารถเลือกตำบลได้ ถ้ากรอกรหัสไปษณีย์ไม่ถูกต้อง", async () => {
    //   const createRetailer = new TNTCreateRetail(page);
    //   await createRetailer.fillPostCode_1("33333");
    //   //must be empty
    //   await createRetailer.dorpDownEmpty("subdistrict", "textbox");
    //   await createRetailer.backToHomePAge();
    // //   await createRetailer.subMitNew();
    // });


    await test.step("User เพิ่มรูปบัตรประจำตัวประชาชนด้านหน้า ขนาดเกิน 5 MB ไม่สำเร็จ ", async () => {
        const createRetailer = new TNTCreateRetail(page);
        await createRetailer.gotoCreateRePage();
        await createRetailer.selectPending();
  
        await createRetailer.subMitNew();
        await createRetailer.gotoUploadPage();
        // await createRetailer.uploadby_IdFile('image_ID_card');
        // /Users/cococake/Desktop/Odds_Mar/thai-nam-thip-e2e/data-test/image2.jpg
      });
      await test.step("User เพิ่ม ใบอนุญาติขายสุรา ขนาดเกิน 5 MB ไม่สำเร็จ  ", async () => {
        const createRetailer = new TNTCreateRetail(page);
        await createRetailer.gotoCreateRePage();
        await createRetailer.selectPending();
  
        await createRetailer.subMitNew();
        await createRetailer.gotoUploadPage();
      });
      await test.step("User เพิ่ม ใบอนุญาติขายบุหรี่ ขนาดเกิน 5 MB ไม่สำเร็จ ", async () => {
        const createRetailer = new TNTCreateRetail(page);
        await createRetailer.gotoCreateRePage();
        await createRetailer.selectPending();
  
        await createRetailer.subMitNew();
        await createRetailer.gotoUploadPage();
        // await createRetailer.uploadby_IdFile('image_ID_card');
      });
  });
});

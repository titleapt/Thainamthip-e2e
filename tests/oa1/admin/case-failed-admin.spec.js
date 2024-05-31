// const { test, expect } = require("@playwright/test");
// const { AdminPage } = require("../../../pageObject/oa1/admin-page");
// const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
// const { users } = require("../../../data-test/data.json");
// const { TNTErdPage } = require("../../../pageObject/allCase/tnt-erd-page");

// const dataTest = {
//   firstName: "John",
//   lastName: "Smith",
//   email: "test@example.com",
//   phoneNumber: "0987876545",
//   password: "Test1212312121",
//   confirmPassword: "Test1212312121",
// };

// test.describe("ผู้ใช้ต้องการใช้งานที่แท็ปแอดมิน", async () => {
// test("ผู้ใช้ต้องการใช้งานที่แท็ปแอดมิน", async ({page}) => {
    // await console.log("Run Admin-OA1-failedCase +1")
//     await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
//         const LoginPage = new TNTLoginPage(page);
//         await LoginPage.gotoLoginAdminPage();
//         await LoginPage.loginAdminPage(
//           users.adminOA1.username,
//           users.adminOA1.password
//         );
//       });
    
//       await test.step("กรณีกรอกข้อมูลไม่ครบ", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName(dataTest.firstName);
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorById("email", "กรุณากรอกข้อมูล");
//         await retailer.checkErrorById("roleId", "กรุณากรอกข้อมูล");
//         await retailer.checkErrorById("password", "กรุณากรอกข้อมูล");
//         await retailer.checkErrorById("confirm_password", "กรุณากรอกข้อมูล");
//       });
    
//       await test.step("กรณีกรอกเบอร์โทรศัพท์ไม่ครบ", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName(dataTest.firstName);
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.fillInEmail("#*");
//         await admin.fillInPhoneNumber("0876");
//         await admin.selectPosition();
//         await admin.fillInPassword(dataTest.password);
//         await admin.fillInConfirmPassword(dataTest.confirmPassword);
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorTx("จำนวนขั้นต่ำ 10 ตัว");
//       });
    
//       await test.step("กรณีกรอกอีเมลล์ซ้ำ", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName(dataTest.firstName);
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.fillInEmailSame(dataTest.email);
//         await admin.fillInPhoneNumber(dataTest.phoneNumber);
//         await admin.selectPosition();
//         await admin.fillInPassword(dataTest.password);
//         await admin.fillInConfirmPassword(dataTest.confirmPassword);
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorTx("อีเมลนี้ถูกใช้ไปแล้ว");
//       });
    
//       await test.step("กรณีกรอกรหัสผ่านไม่ตรงกัน", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName(dataTest.firstName);
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.fillInEmail("#*");
//         await admin.fillInPhoneNumber(dataTest.phoneNumber);
//         await admin.selectPosition();
//         await admin.fillInPassword("1234");
//         await admin.fillInConfirmPassword("2345");
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorTx("รหัสผ่านไม่ตรงกัน");
//       });
    
//       await test.step("กรณีกรอกชื่อโดยใส่อักขระพิเศษ", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName("aaa@#!");
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.fillInEmail("#*");
//         await admin.fillInPhoneNumber(dataTest.phoneNumber);
//         await admin.selectPosition();
//         await admin.fillInPassword(dataTest.password);
//         await admin.fillInConfirmPassword(dataTest.confirmPassword);
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorTx(
//           "กรุณาระบุเป็นตัวอักษร (a-z, A-Z, ก-ฮ) เท่านั้น"
//         );
//       });
    
//       await test.step("กรณีกรอกชื่อโดยใส่ตัวเลข", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName("1235");
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.fillInEmail("#*");
//         await admin.fillInPhoneNumber(dataTest.phoneNumber);
//         await admin.selectPosition();
//         await admin.fillInPassword(dataTest.password);
//         await admin.fillInConfirmPassword(dataTest.confirmPassword);
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorTx(
//           "กรุณาระบุเป็นตัวอักษร (a-z, A-Z, ก-ฮ) เท่านั้น"
//         );
//       });
    
//       await test.step("กรณีกรอกอีเมลล์ไม่ครบ", async () => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
//         await admin.gotoTabAdmin();
//         await admin.pressCreateAdmin();
//         await admin.fillInFirstName(dataTest.firstName);
//         await admin.fillInLastName(dataTest.lastName);
//         await admin.fillInEmailSame("testtes");
//         await admin.fillInPhoneNumber(dataTest.phoneNumber);
//         await admin.selectPosition();
//         await admin.fillInPassword(dataTest.password);
//         await admin.fillInConfirmPassword(dataTest.confirmPassword);
//         await admin.pressButtonSubmit();
//         await retailer.checkErrorTx("กรุณาตรวจสอบอีเมล");
//       });
// })

// });

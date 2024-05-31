// const { test, expect } = require("@playwright/test");
// const { AdminPage } = require("../../../pageObject/oa1/admin-page");
// const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
// const { users } = require("../../../data-test/data.json");

// const dataTest = {
//   firstName: "John",
//   lastName: "Smith",
//   email: "test@example.com",
//   phoneNumber: "0987876545",
//   password: "Test1212312121",
//   confirmPassword: "Test1212312121",
// };

// test.describe("ผู้ใช้ต้องการใช้งานที่แท็ปแอดมิน", async () => {
//   test("ผู้ใช้ต้องการใช้งานที่แท็ปแอดมิน", async ({page}) => {
    // await console.log("Run Admin-OA1-failedCase +1")
//     await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
//       const LoginPage = new TNTLoginPage(page);
//       await LoginPage.gotoLoginAdminPage();
//       await LoginPage.loginAdminPage(
//         users.adminOA1.username,
//         users.adminOA1.password
//       );
//     });
  
//     await test.step("กรณีเพิ่มแอดมิน", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.pressCreateAdmin();
//       await admin.fillInFirstName(dataTest.firstName);
//       await admin.fillInLastName(dataTest.lastName);
//       await admin.fillInEmail("#*");
//       await admin.fillInPhoneNumber(dataTest.phoneNumber);
//       await admin.selectPosition();
//       await admin.fillInPassword(dataTest.password);
//       await admin.fillInConfirmPassword(dataTest.confirmPassword);
//       await admin.pressButtonSubmit();
//     });
  
//     await test.step("กรณีแก้ไขแอดมิน แท็ปเปิดการใช้งาน", async () => {
//       const admin = new AdminPage(page);
  
//       await admin.gotoTabAdmin();
//       await admin.chooseAdmin();
//       await admin.fillInFirstName(dataTest.firstName);
//       await admin.fillInLastName(dataTest.lastName);
//       await admin.fillInPhoneNumber(dataTest.phoneNumber);
//       await admin.pressButtonSubmit();
//       await admin.gotoTabAdmin();
//     });
  
//     await test.step("กรณีแก้ไขแอดมิน แท็ปปิดการใช้งาน", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.chooseTabClose();
//       await admin.chooseAdmin();
//       await admin.fillInFirstName(dataTest.firstName);
//       await admin.fillInLastName(dataTest.lastName);
//       await admin.fillInPhoneNumber(dataTest.phoneNumber);
//       await admin.pressButtonSubmit();
//       await admin.gotoTabAdmin();
//     });
  
//     await test.step("กรณีแก้ไขแอดมิน แท็ปทั้งหมด", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.chooseTabAll();
//       await admin.chooseAdmin();
//       await admin.fillInFirstName(dataTest.firstName);
//       await admin.fillInLastName(dataTest.lastName);
//       await admin.fillInPhoneNumber(dataTest.phoneNumber);
//       await admin.pressButtonSubmit();
//       await admin.gotoTabAdmin();
//     });
  
//     await test.step("กรณีลบแอดมิน", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.chooseAdmin();
//       await admin.deleteAdmin();
//     });
  
//     await test.step("กรณีแก้ไขแอดมิน และกดยกเลิก'", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.chooseAdmin();
//       await admin.fillInFirstName("testedit");
//       await admin.fillInLastName("testedit");
//       await admin.fillInPhoneNumber(dataTest.phoneNumber);
//       await admin.pressButtonCancel();
//       await admin.pressButtonConfirmCancel();
//     });
  
//     await test.step("กรณีปิดการใช้งานแอดมิน", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.chooseAdminOfToggleForClose();
//     });
  
//     await test.step("กรณีเปิดการใช้งานแอดมิน", async () => {
//       const admin = new AdminPage(page);
//       await admin.gotoTabAdmin();
//       await admin.chooseTabClose();
//       await admin.chooseAdminofToggleForOpen();
//     });
//   })

// });

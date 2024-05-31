// const { test, expect } = require("@playwright/test");
// const { AdminPage } = require("../../../pageObject/oa1/admin-page");
// const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
// const { users } = require("../../../data-test/data.json");
// const {TNTErdPage} = require("../../../pageObject/allCase/tnt-erd-page")

// test.describe('ผู้ใช้ต้องการใช้งานค้นหาที่แท็ปแอดมิน',async () => {

//     test('กรณีค้นหาที่แท็ปเปิดการใช้งาน', async ({page}) => {
//         await console.log("Run Search-admin +1")
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
        
//         await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
//             const LoginPage = new TNTLoginPage(page);
//             await LoginPage.gotoLoginAdminPage();
//             await LoginPage.loginAdminPage(
//               users.adminOA1.username,
//               users.adminOA1.password
//             );
//           });
          
//           await test.step("ค้นหาชื่อที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("John");
//             await expect(page.getByRole('cell', { name: "John" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาชื่อที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("John1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหานามสกุลที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("Smith");
//             await expect(page.getByRole('cell', { name: "Smith" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหานามสกุลที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("Smith1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาหน้าที่ที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("eRD");
//             await expect(page.getByRole('cell', { name: "eRD" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหน้าที่ที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("eRD1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาอีเมลล์ที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("t@example.com");
//             await expect(page.getByRole('cell', { name: "t@example.com" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาอีเมลล์ที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("test1@example.com");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("0987876545");
//             await expect(page.getByRole('cell', { name: "0987876545" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("1234");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//     })

//     test('กรณีค้นหาที่แท็ปปิดการใช้งาน', async ({page}) => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
        
//         await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
//             const LoginPage = new TNTLoginPage(page);
//             await LoginPage.gotoLoginAdminPage();
//             await LoginPage.loginAdminPage(
//               users.adminOA1.username,
//               users.adminOA1.password
//             );
//           });

//           await test.step("ค้นหาชื่อที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("John");
//             await expect(page.getByRole('cell', { name: "John" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาชื่อที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("John1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหานามสกุลที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("Smith");
//             await expect(page.getByRole('cell', { name: "Smith" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหานามสกุลที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("Smith1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาหน้าที่ที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("eRD");
//             await expect(page.getByRole('cell', { name: "eRD" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหน้าที่ที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("eRD1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาอีเมลล์ที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("3wwl@odds.team");
//             await expect(page.getByRole('cell', { name: "3wwl@odds.team" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาอีเมลล์ที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("test1@example.com");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("0987876545");
//             await expect(page.getByRole('cell', { name: "0987876545" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabClose();
//             await admin.fillInSearch("1234");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//     })

//     test('กรณีค้นหาที่แท็ปทั้งหมด', async ({page}) => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
        
//         await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
//             const LoginPage = new TNTLoginPage(page);
//             await LoginPage.gotoLoginAdminPage();
//             await LoginPage.loginAdminPage(
//               users.adminOA1.username,
//               users.adminOA1.password
//             );
//           });

//           await test.step("ค้นหาชื่อที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("John");
//             await expect(page.getByRole('cell', { name: "John" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาชื่อที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("John1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหานามสกุลที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("Smith");
//             await expect(page.getByRole('cell', { name: "Smith" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหานามสกุลที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("Smith1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาหน้าที่ที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("eRD");
//             await expect(page.getByRole('cell', { name: "eRD" }).first()).toBeVisible();;
//           });
//           await test.step("ค้นหาหน้าที่ที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("eRD1");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาอีเมลล์ที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("t@example.com");
//             await expect(page.getByRole('cell', { name: "t@example.com" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาอีเมลล์ที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("test1@example.com");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือที่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("0987876545");
//             await expect(page.getByRole('cell', { name: "0987876545" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือที่ไม่มีอยู่ในระบบ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabAll();
//             await admin.fillInSearch("1234");
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//           });
//     })

//     test('กรณีค้นหา 1 ครั้ง และกดที่แท็ป เปิดการใช้งาน, ปิดกำารใช้งาน, ทั้งหมด', async ({page}) => {
//         const admin = new AdminPage(page);
//         const retailer = new TNTErdPage(page);
        
//         await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
//             const LoginPage = new TNTLoginPage(page);
//             await LoginPage.gotoLoginAdminPage();
//             await LoginPage.loginAdminPage(
//               users.adminOA1.username,
//               users.adminOA1.password
//             );
//           });

//           await test.step("ค้นหาชื่อ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.fillInSearch("Dome");
//             await admin.chooseTabClose();
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//             await admin.chooseTabAll();
//             await expect(page.getByRole('cell', { name: "Dome" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหานามสกุล", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabOpen();
//             await admin.fillInSearch("Dommy");
//             await admin.chooseTabClose();
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//             await admin.chooseTabAll();
//             await expect(page.getByRole('cell', { name: "Dommy" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหน้าที่", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabOpen();
//             await admin.fillInSearch("eRD");
//             await admin.chooseTabClose();
//             await expect(page.getByRole('cell', { name: "eRD" }).first()).toBeVisible();
//             await admin.chooseTabAll();
//             await expect(page.getByRole('cell', { name: "eRD" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาอีเมลล์", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabOpen();
//             await admin.fillInSearch("dommy@odds.team");
//             await admin.chooseTabClose();
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//             await admin.chooseTabAll();
//             await expect(page.getByRole('cell', { name: "dommy@odds.team" }).first()).toBeVisible();
//           });
//           await test.step("ค้นหาหมายเลขโทรศัพท์มือถือ", async () => {
//             await admin.gotoTabAdmin();
//             await admin.chooseTabOpen();
//             await admin.fillInSearch("0666666666");
//             await admin.chooseTabClose();
//             await retailer.checkErrorTx("ไม่มีข้อมูล");
//             await admin.chooseTabAll();
//             await expect(page.getByRole('cell', { name: "0666666666" }).first()).toBeVisible();
//           });

//     })

// })
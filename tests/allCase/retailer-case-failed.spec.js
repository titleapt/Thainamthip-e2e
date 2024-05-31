// const { test, expect } = require("@playwright/test");
// const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
// const { users } = require("../../data-test/data.json");
// const {TNTErdPage} = require("../../pageObject/allCase/tnt-erd-page")
// const { Uploadfile } = require("../../pageObject/allCase/upload-file-erd-page")
// const { LoginPageAura } = require("../../pageObject/allCase/aura-web");
// test.describe("ตรวจสอบ case ไม่สำเร็จทั้งหมด", async () => {
//     test("User สามารถสร้างร้านค้าได้ => Login OTP ครั้งแรกสำเร็จ", async ({
//         page,
//     }) => {
//       const dataTest1 = {
//         ShopName: "Uploadfilefailed-1",
//         firstName: "Jame",
//         lastName: "smith",
//         idTax: "1320304040300",
//         email: "user1@odds.team",
//         cusType: "TT-DS",
//         storeType: "ร้านเบ็ดเตล็ด",
//         openHours: "01",
//         openMin: "01",
//         closeH: "08",
//         closeM: "08",
//         postCode: "74110",
//         subdistrict: "ตลาดกระทุ่มแบน",
//         address: "39/3",
//         billpoCode: "74110",
//         billsubdistrict: "คลองมะเดื่อ",
//         billaddress: "49/3 หมู่ 3",
//     };

//     const dataTest2 = {
//       ShopName: "Uploadfilefailed-2",
//       firstName: "Jame",
//       lastName: "smith",
//       idTax: "1320304040300",
//       email: "user1@odds.team",
//       cusType: "TT-DS",
//       storeType: "ร้านเบ็ดเตล็ด",
//       openHours: "01",
//       openMin: "01",
//       closeH: "08",
//       closeM: "08",
//       postCode: "74110",
//       subdistrict: "ตลาดกระทุ่มแบน",
//       address: "39/3",
//       billpoCode: "74110",
//       billsubdistrict: "คลองมะเดื่อ",
//       billaddress: "49/3 หมู่ 3",
//     };
//         const adminLogin = new TNTLoginPage(page);
//         await adminLogin.gotoLoginAdminPage();
//         await adminLogin.loginAdminPage(
//             users.adminERD.username,
//             users.adminERD.password
//         );
//         const retailer = new TNTErdPage(page);
        
//         await test.step(" User สร้างร้านค้า โดยเลือกสถานะเป็นอนุมัติและกรอกข้อมูลไม่ครบ", async () => {

//             await retailer.addRetailer();
//             await retailer.chooseStatusApprove();

//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorById("retailerName", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("firstName", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("lastName", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("mobilePhoneNumber", "กรุณากรอกข้อมูล");

//             await retailer.checkErrorById("customerTypeId", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("storeTypeId", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("startHours", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("startMin", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("endHours", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("endMin", "กรุณากรอกข้อมูล");

//             await retailer.checkErrorById("postCode", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("subdistrict", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("district", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("province", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("address", "กรุณากรอกข้อมูล");

//             await retailer.checkErrorById("billingPostCode", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingSubdistrict", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingDistrict", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");

//             await retailer.backToHomePage();
//         });
//         await test.step(" User เพิ่มร้านค้าโดยเลือกสถานะเป็นรอดำเนินการ / ดราฟท์ และเลือกประเภทไฟล์ไม่ถูกต้อง", async () => {

//           await retailer.addRetailer();
//           await retailer.chooseStatusPending();
//           await retailer.fillStoreName(dataTest1.ShopName);
//           await retailer.fillName(dataTest1.firstName);
//           await retailer.fillSurname(dataTest1.lastName);
//           await retailer.fillTaxNumber(dataTest1.idTax);

//           const loginAura = new LoginPageAura(page);
//           const phoneNumber = await loginAura.randomPhoneNumber(10);
//           await retailer.fillMobileNo(phoneNumber);
//           const secNumber = await loginAura.randomPhoneNumber(10);
//           await retailer.fillSecondMobile(secNumber);
//           await retailer.fillEmail(dataTest1.email);
//           await retailer.fillStoreInfo("TT-DS", "ร้านเบ็ดเตล็ด");
//           await retailer.fillOpenTime("08", "01");
//           await retailer.fillCloseTime("10", "01");
//           await retailer.fillDayWork("อา");
//           await retailer.fillDayWork("อ");

//           await retailer.fillPostCode(dataTest1.postCode);
//           await retailer.chooseSubdistrict(dataTest1.subdistrict);
//           await retailer.fillAddress(dataTest1.address);

//           await retailer.checkBlockAddress();
//           await retailer.pressButtonSubmit();

//           const uploadfile = new Uploadfile(page);
//           await uploadfile.gotoDocumentTab();
//           await uploadfile.uploadFileIsNotPNG();
//           await retailer.checkErrorTx(
//               "ประเภทไฟล์ไม่ถูกต้อง"
//           );
//           await uploadfile.buttonsubmit();
//           await retailer.backToHomePage();
//       });

//       await test.step(" User เพิ่มร้านค้าโดยเลือกสถานะเป็นรอดำเนินการ / ดราฟท์ และเลือกไฟล์มีขนาดใหญ่เกินไป", async () => {

//         await retailer.addRetailer();
//         await retailer.chooseStatusPending();
//         await retailer.fillStoreName(dataTest2.ShopName);
//         await retailer.fillName(dataTest2.firstName);
//         await retailer.fillSurname(dataTest2.lastName);
//         await retailer.fillTaxNumber(dataTest2.idTax);

//         const loginAura = new LoginPageAura(page);
//         const phoneNumber = await loginAura.randomPhoneNumber(10);
//         await retailer.fillMobileNo(phoneNumber);
//         const secNumber = await loginAura.randomPhoneNumber(10);
//         await retailer.fillSecondMobile(secNumber);
//         await retailer.fillEmail(dataTest2.email);

//         await retailer.fillPostCode(dataTest2.postCode);
//         await retailer.chooseSubdistrict(dataTest2.subdistrict);
//         await retailer.fillAddress(dataTest2.address);

//         await retailer.checkBlockAddress();
//         await retailer.pressButtonSubmit();

//         const uploadfile = new Uploadfile(page);
//         await uploadfile.gotoDocumentTab();
//         await uploadfile.uploadFileToBig();
//         await retailer.checkErrorTx(
//             " ไฟล์มีขนาดใหญ่เกินไป"
//         );
//         await uploadfile.buttonsubmit();
//         await retailer.backToHomePage();
//     });
//         await test.step("User ไม่สามารถกรอกหมายเลขโทรศัพท์ซ้ำเบอร์ที่มีอยู่ในระบบได้", async () => {

//           const retailer = new TNTErdPage(page);
//             await retailer.addRetailer();
//             await retailer.chooseStatusApprove();
//             await retailer.fillMobileNo("0367117307");
//             await retailer.checkErrorTx("หมายเลขโทรศัพท์มือถือนี้ถูกใช้ไปแล้ว");
//           });
//           await test.step("User ไม่สามารถเพิ่มเลขภาษีอากรน้อยกว่า 13 หลักได้", async () => {
//             const retailer = new TNTErdPage(page);
//             await retailer.fillTaxNumber("123");
//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorTx(
//               "จำนวนขั้นต่ำ 13 ตัว"
//             );
//           });
//           await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์น้อยกว่า 10 หลักได้", async () => {
//             const retailer = new TNTErdPage(page);
//             await retailer.fillMobileNo("09000");
//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorTx(
//               "จำนวนขั้นต่ำ 10 ตัว"
//             );
//           });
//           await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์สำรองน้อยกว่า 10 หลักได้", async () => {
//             const retailer = new TNTErdPage(page);
//             await retailer.fillSecondMobile("08123");
//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorById(
//               "secondaryPhoneNumber",
//               "จำนวนขั้นต่ำ 10 ตัว"
//             );
//           });
      
//           await test.step("User ไม่สามารถเพิ่มอีเมลไม่ถูกต้อง", async () => {
//             const retailer = new TNTErdPage(page);
//             await retailer.fillEmail("jjjjj");
//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorTx("กรุณาตรวจสอบอีเมล");
//           });
//           await test.step("User ไม่สามารถ กรอกเวลาเปิด-ปิดร้านค้าเป็นเวลาเดียวกันได้", async () => {
//             const retailer = new TNTErdPage(page);
//             await retailer.fillOpenTime("02", "02");
//             await retailer.fillCloseTime("02", "02");
//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorTx("เวลาปิดซ้ำกับเวลาเปิด");
//             await retailer.backToHomePage();
//         });
        

//         await test.step(" User แก้ไขร้านค้าที่แท็ปอนุมัติ และกรอกข้อมูลไม่ครบ ", async () => {
//           const retailer = new TNTErdPage(page);
//             await retailer.gotoApproveTab();
//             await retailer.chooseID();
//             await retailer.clearAllField();
//             await retailer.pressButtonSubmit();
//             await retailer.checkErrorById("firstName", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("lastName", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("mobilePhoneNumber", "กรุณากรอกข้อมูล");

//             await retailer.checkErrorById("customerTypeId", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("storeTypeId", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("postCode", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("subdistrict", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("district", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("province", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("address", "กรุณากรอกข้อมูล");

//             await retailer.checkErrorById("billingPostCode", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingSubdistrict", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingDistrict", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
//             await retailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
//             await retailer.backToHomePage();
//         });

//         await test.step("User เลือกสถานะเป็น ปฏิเสธ โดยไม่เลือกแรงจูงใจ", async () => {
//           const retailer = new TNTErdPage(page);
//             await retailer.chooseID();
//             await retailer.chooseStatusReject();
//             await retailer.chooseRejectCategory();
//             await retailer.pressButtonComfirmReject();
//             await expect(
//             page.getByTestId("subRejectCategory").getByText("กรุณากรอกข้อมูล")
//           ).toHaveText("กรุณากรอกข้อมูล");
//             await retailer.pressButtonCancelReject();
//             await retailer.backToHomePage();
//         });

//         await test.step("User เลือกสถานะเป็น ปฏิเสธ โดยกรอกแต่แสดงความคิดเห็น", async () => {
//           const retailer = new TNTErdPage(page);
//             await retailer.chooseID();
//             await retailer.chooseStatusReject();
//             await retailer.fillComment("test comment");
//             await retailer.pressButtonComfirmReject();
//             await expect(
//             page.getByTestId("rejectCategory").getByText("กรุณากรอกข้อมูล")
//           ).toHaveText("กรุณากรอกข้อมูล");
//             await expect(
//             page.getByTestId("subRejectCategory").getByText("กรุณากรอกข้อมูล")
//           ).toHaveText("กรุณากรอกข้อมูล");
//             await retailer.pressButtonCancelReject();
//         });

//     });
// });

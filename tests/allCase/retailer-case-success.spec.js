// const { test, expect } = require("@playwright/test");
// const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
// const { LoginPageAura } = require("../../pageObject/allCase/aura-web");
// const { users } = require("../../data-test/data.json");
// const {TNTErdPage} = require("../../pageObject/allCase/tnt-erd-page")
// const { Uploadfile } = require("../../pageObject/allCase/upload-file-erd-page")

// test.describe("ตรวจสอบ case ที่สำเร็จ", async () => {
//     test("User สามารถสร้างร้านค้าได้ => Login OTP ครั้งแรกสำเร็จ", async ({
//         page,
//     }) => {
//         const dataTest = {
//             ShopName: "ร้าน Pending : ",
//             firstName: "Jame",
//             lastName: "smith",
//             idTax: "1320304040300",
//             email: "user1@odds.team",
//             cusType: "TT-DS",
//             storeType: "ร้านเบ็ดเตล็ด",
//             openHours: "01",
//             openMin: "01",
//             closeH: "08",
//             closeM: "08",
//             postCode: "74110",
//             subdistrict: "ตลาดกระทุ่มแบน",
//             address: "39/3",
//             billpoCode: "74110",
//             billsubdistrict: "คลองมะเดื่อ",
//             billaddress: "49/3 หมู่ 3",
//         };
//         const adminLogin = new TNTLoginPage(page);
//         await adminLogin.gotoLoginAdminPage();
//         await adminLogin.loginAdminPage(
//             users.adminERD.username,
//             users.adminERD.password
//         );

//         const retailer = new TNTErdPage(page);
//         const loginAura = new LoginPageAura(page);

//         const storeNum = await loginAura.randomPhoneNumber(3);

//         await test.step(" User เพิ่มร้านค้าโดยเลือกสถานะเป็นรอดำเนินการ / ดราฟท์", async () => {

//             await retailer.addRetailer();
//             await retailer.chooseStatusPending();

//             await retailer.fillStoreName(dataTest.ShopName+storeNum);

//             await retailer.fillName(dataTest.firstName);
//             await retailer.fillSurname(dataTest.lastName);
//             await retailer.fillTaxNumber(dataTest.idTax);

//             const phoneNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillMobileNo(phoneNumber);
//             const secNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillSecondMobile(secNumber);
//             await retailer.fillEmail(dataTest.email);
//             await retailer.fillStoreInfo("TT-DS", "ร้านเบ็ดเตล็ด");
//             await retailer.fillOpenTime("08", "01");
//             await retailer.fillCloseTime("10", "01");
//             await retailer.fillDayWork("อา");
//             await retailer.fillDayWork("อ");

//             await retailer.fillPostCode(dataTest.postCode);
//             await retailer.chooseSubdistrict(dataTest.subdistrict);
//             await retailer.fillAddress(dataTest.address);

//             await retailer.checkBlockAddress();
//             await retailer.pressButtonSubmit();

//             const uploadfile = new Uploadfile(page);
//             await uploadfile.gotoDocumentTab();
//             await uploadfile.uploadIDcard();
//             await uploadfile.uploadLiquorLicense();
//             await uploadfile.uploadTobaccoLicense();
//             await uploadfile.uploadStorePicture();
//             await uploadfile.uploadPORPOR20();
//             await uploadfile.buttonsubmit();
//             await page.waitForTimeout(3000);
//             await retailer.backToHomePage();
//         });

//         await test.step("User แก้ไขร้านค้าที่แท็ปสถานะรอดำเนินการ", async () => {
//             const retailer = new TNTErdPage(page);
//             const testData01 = {
//                 storeName: "Pendingถูกแก้ไข :",
//                 name: "อิ้งอิ้ง",
//                 surname: "อิ้งอิ้งอิ้ง",
//                 color: "GRAPHITE",
//                 taxNumber: "1234321234562",
//                 cusType: "TT-DSD",
//                 storeType: "สถานศึกษา",
//                 mobileNo: "09403943049",
//                 secondMobile: "0652361671",
//                 email: "ink@odds.team",
//                 postCode: "10900",
//                 subdistrict: "ลาดยาว",
//                 address: "19/88",
//             };

//             await retailer.chooseID();
//             await retailer.fillStoreName(testData01.storeName + storeNum);

//             await retailer.fillName(testData01.name);
//             await retailer.fillSurname(testData01.surname);
//             await retailer.fillTaxNumber(testData01.taxNumber);
//             const loginAura = new LoginPageAura(page);
//             const phoneNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillMobileNo(phoneNumber);
//             const secNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillSecondMobile(secNumber);
//             await retailer.fillEmail(testData01.email);

//             await retailer.fillPostCode(testData01.postCode);
//             await retailer.chooseSubdistrict(testData01.subdistrict);
//             await retailer.fillAddress(testData01.address);
//             await retailer.checkBlockAddress();
//             await retailer.pressButtonSubmit();
//             await page.waitForTimeout(3000);
//         });
//         await test.step("User แก้ไขร้านค้าที่แท็ปสถานะรอดำเนินการ โดยเปลี่ยนสถานะเป็นปฏิเสธ", async () => {
//             const retailer = new TNTErdPage(page);
//             await retailer.chooseID();
//             await retailer.chooseStatusReject();
//             await retailer.chooseRejectCategory();
//             await retailer.chooseSubRejectCategory();
//             await retailer.pressButtonComfirmReject();
//             await retailer.pressButtonSubmit();
//             await retailer.backToHomePage();
//             await page.waitForTimeout(1000);
//         });

//         await test.step("User แก้ไขร้านค้าที่แท็ปสถานะปฏิเสธ", async () => {
//             const retailer = new TNTErdPage(page);
//             const testData02 = {
//                 storeName: "ร้าน Pending => Reject :",
//                 name: "ปฎิเสธ",
//                 surname: "นะคะ",
//                 taxNumber: "1234848383838",
//                 cusType: "TT-DS",
//                 storeType: "ซุ้มอาหาร",
//                 mobileNo: "0904003004",
//                 secondMobile: "0652361677",
//                 email: "user3@odds.team",
//                 postCode: "10230",
//                 subdistrict: "คันนายาว",
//                 address: "902",
//             };
//             await retailer.gotoRejectedTab();
//             await retailer.chooseID();
//             await retailer.fillStoreName(testData02.storeName+storeNum);

//             await retailer.fillName(testData02.name);
//             await retailer.fillSurname(testData02.surname);
//             await retailer.fillTaxNumber(testData02.taxNumber);
//             const loginAura = new LoginPageAura(page);
//             const phoneNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillMobileNo(phoneNumber);
//             const secNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillSecondMobile(secNumber);
//             await retailer.fillEmail(testData02.email);
//             await retailer.fillStoreInfo("TT-DSD", "ร้านอาหาร");
//             await retailer.fillOpenTime("10", "05");
//             await retailer.fillCloseTime("05", "05");
//             await retailer.fillDayWork("ศ");
//             await retailer.fillDayWork("อา");
//             await retailer.fillDayWork("พ");
//             await retailer.fillDayWork("พฤ");

//             await retailer.fillPostCode(testData02.postCode);
//             await retailer.chooseSubdistrict(testData02.subdistrict);
//             await retailer.fillAddress(testData02.address);
//             await page.waitForTimeout(1000)
//             await retailer.pressButtonSubmit();
//             await page.waitForTimeout(1000);
//             await retailer.backToHomePage();
//         });
//         await test.step("User แก้ไขร้านค้าที่แท็ปปฏิเสธ โดยเปลี่ยนสถานะเป็นอนุมัติ", async () => {
//             const testData025 = {
//                 postCode: "74110",
//                 subdistrict: "ท่าไม้",
//                 address: "25/1",
//             };
//             const retailer = new TNTErdPage(page);
//             await retailer.gotoRejectedTab();
//             await retailer.chooseID();

//             await retailer.chooseStatusApprove();
//             await retailer.chooseaApproveCategory();
//             await retailer.fillApproveComment();
//             await retailer.pressButtonComfirmApprove();

//             await retailer.fillPostCode(testData025.postCode);
//             await retailer.chooseSubdistrict(testData025.subdistrict);
//             await retailer.fillAddress(testData025.address);
//             await retailer.checkBlockAddress();

//             await retailer.pressButtonSubmit();
//             await page.waitForTimeout(3000)
//             await retailer.backToHomePage();
//         });

//         await test.step("User แก้ไขร้านค้าที่แท็ปอนุมัติ", async () => {
//             const retailer = new TNTErdPage(page);
//             const testData03 = {
//                 storeName: "Final approve Store:",
//                 name: "อนุมัติ",
//                 surname: "แล้วค่ะ",
//                 taxNumber: "1239495843022",
//                 cusType: "TT-DS",
//                 storeType: "ซุ้มอาหาร",
//                 mobileNo: "0904003004",
//                 secondMobile: "0652361677",
//                 email: "user3@odds.team",
//                 postCode: "10230",
//                 subdistrict: "คันนายาว",
//                 address: "902",
//             };
            
//             await retailer.gotoApproveTab();
//             await retailer.chooseID();

//             await retailer.fillStoreName(testData03.storeName+storeNum);

//             await retailer.fillName(testData03.name);
//             await retailer.fillSurname(testData03.surname);
//             await retailer.fillTaxNumber(testData03.taxNumber);
//             const loginAura = new LoginPageAura(page);
//             const phoneNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillMobileNo(phoneNumber);
//             const secNumber = await loginAura.randomPhoneNumber(10);
//             await retailer.fillSecondMobile(secNumber);
//             await retailer.fillEmail(testData03.email);

//             await retailer.fillStoreInfo(testData03.cusType, testData03.storeType);
//             await retailer.fillOpenTime("03", "09");
//             await retailer.fillCloseTime("09","09");
//             await retailer.fillDayWork("อา");
//             await retailer.fillDayWork("พ");
//             await retailer.fillDayWork("พฤ");

//             await retailer.fillPostCode(testData03.postCode);
//             await retailer.chooseSubdistrict(testData03.subdistrict);
//             await retailer.fillAddress(testData03.address);
//             await page.waitForTimeout(1000);
//             await retailer.checkBlockAddress();
//             await page.waitForTimeout(1000);
//             await retailer.checkBlockAddress();
//             await retailer.pressButtonSubmit();
//             await retailer.backToHomePage();
//         });
        
//     });
// });

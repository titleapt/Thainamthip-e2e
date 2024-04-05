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

// test.beforeEach("suite setup", async ({ page }) => {
//   const adminLogin = new TNTLoginPage(page);

//   await adminLogin.gotoLoginAdminPage();
//   await adminLogin.loginAdminPage(
//     users.adminERD.username,
//     users.adminERD.password
//   );

test.describe("ตรวจสอบการเพิ่มที่อยู่ โดยใส่รหัสไปษณีย์ได้", async () => {
    test("Check Validate Field & Auto Field", async ({ page }) => {
        await test.step("User ไม่สามารถกรอกหมายเลขโทรศัพท์ซ้ำเบอร์ที่มีอยู่ในระบบได้", async () => {
            const adminLogin = new TNTLoginPage(page);

            await adminLogin.gotoLoginAdminPage();
            await adminLogin.loginAdminPage(
                users.adminERD.username,
                users.adminERD.password
            );
            const createRetailer = new TNTCreateRetail(page);
            await createRetailer.gotoCreateRePage();
            await createRetailer.selectApprove();
            await createRetailer.fillMoblie('0958688888');
            // await createRetailer.subMitNew();
            await createRetailer.checkErrorTx('หมายเลขโทรศัพท์มือถือนี้ถูกใช้ไปแล้ว');

        });
        // await test.step("User ไม่สามารถเพิ่มเลขภาษีอากรน้อยกว่า 13 หลักได้", async () => {
        //     const createRetailer = new TNTCreateRetail(page);
        //     // await createRetailer.gotoCreateRePage();
        //     // await createRetailer.selectPending();
        //     await createRetailer.fillidTax("123");
        //     await createRetailer.subMitNew();
        //     await createRetailer.checkErrorTx('จำนวนตัวอักษรขั้นต่ำ 13');
        // });
        // await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์น้อยกว่า 10 หลักได้", async () => {
        //     const createRetailer = new TNTCreateRetail(page);
        //     // await createRetailer.gotoCreateRePage();
        //     // await createRetailer.selectPending();
        //     await createRetailer.fillMoblie("09000");
        //     await createRetailer.subMitNew();
        //     await createRetailer.checkErrorTx('จำนวนตัวอักษรขั้นต่ำ 10');
        // });
        // await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์สำรองน้อยกว่า 10 หลักได้", async () => {
        //     const createRetailer = new TNTCreateRetail(page);
        //     // await createRetailer.gotoCreateRePage();
        //     // await createRetailer.selectPending();
        //     await createRetailer.fillMoblieSec("08123");
        //     await createRetailer.subMitNew();
        //     await createRetailer.checkErrorById('secondaryPhoneNumber','จำนวนตัวอักษรขั้นต่ำ 10');
        // });


        // await test.step("User ไม่สามารถเพิ่มอีเมลไม่ถูกต้อง", async () => {
        //     const createRetailer = new TNTCreateRetail(page);
        //     // await createRetailer.gotoCreateRePage();
        //     // await createRetailer.selectPending();
        //     await createRetailer.fillEmail("jjjjj");
        //     await createRetailer.subMitNew();
        //     await createRetailer.checkErrorTx('กรุณาตรวจสอบอีเมล');
        // });
        // await test.step("User ไม่สามารถ กรอกเวลาเปิด-ปิดร้านค้าเป็นเวลาเดียวกันได้", async () => {
        //     const createRetailer = new TNTCreateRetail(page);
        //     // await createRetailer.gotoCreateRePage();
        //     // await createRetailer.selectPending();
        //     await createRetailer.fillOpenTime("02", "02");
        //     await createRetailer.fillCloseTime("02", "02");
        //     await createRetailer.subMitNew();
        //     await createRetailer.checkErrorTx('เวลาปิดซ้ำกับเวลาเปิด');
        // });
        // await test.step("User ไม่สามารถเลือกตำบลได้ ถ้ากรอกรหัสไปษณีย์ไม่ถูกต้อง", async () => {
        //     const createRetailer = new TNTCreateRetail(page);
        //     // await createRetailer.gotoCreateRePage();
        //     // await createRetailer.selectPending();
        //     await createRetailer.subMitNew();
        //     await createRetailer.checkErrorTx('เวลาปิดซ้ำกับเวลาเปิด');
        // });
        await test.step("User ไม่สามารถเลือกตำบลได้ ถ้ากรอกรหัสไปษณีย์ไม่ถูกต้อง", async () => {
            const createRetailer = new TNTCreateRetail(page);
        
            await createRetailer.fillPostCode_1("33333");
            //must be empty
            await createRetailer.dorpDownEmpty('subdistrict','textbox');
           
        });
        //--------------------------------------------------------------
        //2
        await test.step("User สามารถกรอกหรัสไปษณีย์เพื่อ Filter ตำบลได้", async () => {
            const createRetailer = new TNTCreateRetail(page);
            // await createRetailer.gotoCreateRePage();
            // await createRetailer.selectApprove();
            await createRetailer.fillPostCode_1("74110");
            await createRetailer.checkFilterSubdistrict("คลองมะเดื่อ");
            //   await createRetailer.checkFilterSubdistrict('บางยาง');
            //   await createRetailer.checkFilterSubdistrict('ตลาดกระทุ่มแบน');
            //   await createRetailer.checkFilterSubdistrict('สวนหลวง');
        });
        await test.step("User สามารถเลือกตำบล เพื่อ auto fill อำเภอและจังหวัดได้", async () => {
            const createRetailer = new TNTCreateRetail(page);
            // await createRetailer.gotoCreateRePage();
            // await createRetailer.selectPending();
            await createRetailer.fillPostCode_1("74110");
            await createRetailer.fillSubDistrict_1("คลองมะเดื่อ");
            await createRetailer.checkFilterByDistrict("กระทุ่มแบน", "สมุทรสาคร");
        });
    });
});

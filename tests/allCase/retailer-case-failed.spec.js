const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
// const { LoginPage } = require("../../pageObject/login-role-erd");
const { LoginPageAura } = require("../../pageObject/allCase/aura-web");
const { users } = require("../../data-test/data.json");
const { StatusPending } = require("../../pageObject/tap-pending");
// const { LoginPageAura } = require("../pageObject/allCase/aura-web");
const { log } = require("console");
const { setTimeout } = require("timers");

test.describe("Case : Retiler สามารถ Login Aura ได้ สำเร็จ", async () => {
    test("User สามารถสร้างร้านค้าได้ => Login OTP ครั้งแรกสำเร็จ", async ({
        page,
    }) => {
        const dataTest = {
            ShopName: "AllShopTest-3",
            firstName: "Jame",
            lastName: "smith",
            idTax: "1320304040300",
            // mobileNo: "0629222222",
            // mobileSec: "0930213096",
            email: "user1@odds.team",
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
            billaddress: "49/3 หมู่ 3",
        };
        //   -----------------------------------------------------------------------
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(
            users.adminERD.username,
            users.adminERD.password
        );
        const createRetailer = new TNTCreateRetail(page);
        await test.step(" CASE : ERD => Create => validate empty field [approve]", async () => {

            // const createRetailer = new TNTCreateRetail(page);
            await createRetailer.gotoCreateRePage();
            await createRetailer.selectApprove();

            await createRetailer.subMitNew();
            await createRetailer.checkErrorById("retailerName", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("firstName", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("lastName", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("mobilePhoneNumber", "กรุณากรอกข้อมูล");

            await createRetailer.checkErrorById("customerTypeId", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("storeTypeId", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("startHours", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("startMin", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("endHours", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("endMin", "กรุณากรอกข้อมูล");

            await createRetailer.checkErrorById("postCode", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("subdistrict", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("district", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("province", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("address", "กรุณากรอกข้อมูล");

            await createRetailer.checkErrorById("billingPostCode", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("billingSubdistrict", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("billingDistrict", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("billingProvince", "กรุณากรอกข้อมูล");
            // await page.waitForTimeout(500)
            await createRetailer.backToHomePAge();
        });

        // await test.step("ERD edit retailer at Pending Tab", async () => {
        //     const editPending = new StatusPending(page);
        //     //   await editPending.addStore();
        //     const testData01 = {
        //         storeName: "PendingShop",
        //         name: "อิ้งอิ้ง",
        //         surname: "อิ้งอิ้งอิ้ง",
        //         color: "GRAPHITE",
        //         taxNumber: "1234321234562",
        //         cusType: "TT-DSD",
        //         storeType: "สถานศึกษา",
        //         mobileNo: "09403943049",
        //         secondMobile: "0652361671",
        //         email: "ink@odds.team",
        //         postCode: "10900",
        //         subdistrict: "ลาดยาว",
        //         address: "19/88",
        //     };

        //     await editPending.chooseIds();
        //     await editPending.editStoreName(testData01.storeName);
        //     await editPending.editName(testData01.name);
        //     await editPending.editSurname(testData01.surname);
        //     await editPending.editTaxNumber(testData01.taxNumber);
        //     const loginAura = new LoginPageAura(page);
        //     const phoneNumber = await loginAura.randomPhoneNumber(10);
        //     await editPending.editMobileNo(phoneNumber);
        //     const secNumber = await loginAura.randomPhoneNumber(10);
        //     await editPending.editSecondMobile(secNumber);
        //     await editPending.editMail(testData01.email);
        //     //ต้องการกรอกในหน้านี้
        //     const createRetailer = new TNTCreateRetail(page);
        //     await createRetailer.fillStoreInfo(
        //         testData01.cusType,
        //         testData01.storeType
        //     );
        //     await createRetailer.fillOpenTime("07", "00");
        //     await createRetailer.fillCloseTime("18", "00");
        //     await createRetailer.fillDayWork("ศ");
        //     await createRetailer.fillDayWork("อา");
        //     await createRetailer.fillDayWork("พ");

        //     await editPending.editFieldPostCode(testData01.postCode);
        //     await createRetailer.fillSubDistrict_1(testData01.subdistrict);
        //     await createRetailer.fillAddress_1(testData01.address);
        //     //   await editPending.editCheckBlockAddress();
        //     await editPending.clickButton();
        // });
        // await test.step("ERD edit Pending => Reject", async () => {
        //     const editPending = new StatusPending(page);
        //     //   await editPending.addStore();
        //     await editPending.chooseIds();
        //     await editPending.selectStatusReject();
        //     await editPending.popupReject();
        //     await editPending.clickButton();
        //     await createRetailer.backToHomePAge();
        // });


    });
});

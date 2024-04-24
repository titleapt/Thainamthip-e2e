const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
// const { LoginPage } = require("../../pageObject/login-role-erd");
const { LoginPageAura } = require("../../pageObject/allCase/aura-web");
const { users } = require("../../data-test/data.json");
const { StatusPending } = require("../../pageObject/tap-pending");
const { eRDrejectTab } = require('../../pageObject/tnt-eRD-rejecttab-page');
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
        const editPending = new StatusPending(page);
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
        await test.step(" CASE : ERD can clear data  ", async () => {

            // const createRetailer = new TNTCreateRetail(page);
            const RejectTab = new eRDrejectTab(page);
            await RejectTab.gotoRejectTab();
            await expect(page.getByText('ถูกปฏิเสธ')).toBeVisible();
            await RejectTab.gotoRow();

            await RejectTab.clearAllField();
            await RejectTab.gotoSubmit();
            await page.waitForTimeout(500);
            await createRetailer.backToHomePAge();
            // await expect(page.getByText()).toBeVisible();
           
        });

        await test.step(" CASE : ERD => goto Tab Approve => Check Validate Field ", async () => {

            // const createRetailer = new TNTCreateRetail(page);
            const RejectTab = new eRDrejectTab(page);
            await page.getByText('อนุมัติแล้ว').click();
            await editPending.chooseIds();
            await RejectTab.clearAllField();
            await editPending.clickButton();
            await page.waitForTimeout(500);
            await createRetailer.checkErrorById("retailerName", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("firstName", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("lastName", "กรุณากรอกข้อมูล");
            await createRetailer.checkErrorById("mobilePhoneNumber", "กรุณากรอกข้อมูล");

            await createRetailer.checkErrorById("customerTypeId", "กรุณากรอกข้อมูล");
                //เหลือ เช็คเวลาให้ตรงกัน [manual]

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
            // await expect(page.getByText()).toBeVisible();
           
        });

       


    });
});

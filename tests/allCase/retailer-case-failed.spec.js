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
        await test.step("User ไม่สามารถกรอกหมายเลขโทรศัพท์ซ้ำเบอร์ที่มีอยู่ในระบบได้", async () => {
            await createRetailer.gotoCreateRePage();
            await createRetailer.selectApprove();
            await createRetailer.fillMoblie("0958688888");
            await createRetailer.checkErrorTx("หมายเลขโทรศัพท์มือถือนี้ถูกใช้ไปแล้ว");
          });
          await test.step("User ไม่สามารถเพิ่มเลขภาษีอากรน้อยกว่า 13 หลักได้", async () => {
            // const createRetailer = new TNTCreateRetail(page);
            // await createRetailer.gotoCreateRePage();
            // await createRetailer.selectPending();
            await createRetailer.fillidTax("123");
            await createRetailer.subMitNew();
            await createRetailer.checkErrorTx(
              "จำนวนขั้นต่ำ 13 ตัว"
            );
          });
          await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์น้อยกว่า 10 หลักได้", async () => {
            // const createRetailer = new TNTCreateRetail(page);
            // await createRetailer.gotoCreateRePage();
            // await createRetailer.selectPending();
            await createRetailer.fillMoblie("09000");
            await createRetailer.subMitNew();
            await createRetailer.checkErrorTx(
              "จำนวนขั้นต่ำ 10 ตัว"
            );
          });
          await test.step("User ไม่สามารถเพิ่มหมายเลขโทรศัพท์สำรองน้อยกว่า 10 หลักได้", async () => {
            // const createRetailer = new TNTCreateRetail(page);
            // await createRetailer.gotoCreateRePage();
            // await createRetailer.selectPending();
            await createRetailer.fillMoblieSec("08123");
            await createRetailer.subMitNew();
            await createRetailer.checkErrorById(
              "secondaryPhoneNumber",
              "จำนวนขั้นต่ำ 10 ตัว"
            );
          });
      
          await test.step("User ไม่สามารถเพิ่มอีเมลไม่ถูกต้อง", async () => {
            await createRetailer.fillEmail("jjjjj");
            await createRetailer.subMitNew();
            await createRetailer.checkErrorTx("กรุณาตรวจสอบอีเมล");
          });
          await test.step("User ไม่สามารถ กรอกเวลาเปิด-ปิดร้านค้าเป็นเวลาเดียวกันได้", async () => {
            await createRetailer.fillOpenTime("02", "02");
            await createRetailer.fillCloseTime("02", "02");
            await createRetailer.subMitNew();
            await createRetailer.checkErrorTx("เวลาปิดซ้ำกับเวลาเปิด");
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
            await createRetailer.backToHomePAge();
        });
        //----------------------------------------------------------------//
        

       


    });
});

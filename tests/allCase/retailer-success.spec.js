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
        // await test.step(" CASE : ERD Create retailer by erd [Pending]", async () => {
        //     const adminLogin = new TNTLoginPage(page);
        //     await adminLogin.gotoLoginAdminPage();
        //     await adminLogin.loginAdminPage(
        //         users.adminERD.username,
        //         users.adminERD.password
        //     );
        //     const createRetailer = new TNTCreateRetail(page);
        //     await createRetailer.gotoCreateRePage();
        //     await createRetailer.selectPending();
        //     await createRetailer.fillShopNme(dataTest.ShopName);
        //     await createRetailer.fillFirstNme(dataTest.firstName);
        //     await createRetailer.fillLastNme(dataTest.lastName);

        //     await createRetailer.fillidTax(dataTest.idTax);

        //     const loginAura = new LoginPageAura(page);
        //     const phoneNumber = await loginAura.randomPhoneNumber(10);
        //     await createRetailer.fillMoblie(phoneNumber);
        //     const secNumber = await loginAura.randomPhoneNumber(10);
        //     await createRetailer.fillMoblieSec(secNumber);
        //     await createRetailer.fillEmail(dataTest.email);
        //     await createRetailer.fillStoreInfo("TT-DS", "ร้านเบ็ดเตล็ด");
        //     await createRetailer.fillOpenTime("08", "01");
        //     await createRetailer.fillCloseTime("10", "01");
        //     await createRetailer.fillDayWork("อา");
        //     await createRetailer.fillDayWork("อ");

        //     await createRetailer.fillPostCode_1(dataTest.postCode);
        //     await createRetailer.fillSubDistrict_1(dataTest.subdistrict);
        //     await createRetailer.fillAddress_1(dataTest.address);

        //     await createRetailer.chooseSameAd();
        //       await createRetailer.subMitNew();
        //     await createRetailer.backToHomePAge();
        //     //เหลือ expect ผลลัพ
        //     //   await page.getByText("อนุมัติแล้ว").click();
        //     //   await expect(page.getByRole("cell", { name: phoneNumber })).toBeVisible();
        // });
        const createRetailer = new TNTCreateRetail(page);
        await test.step(" CASE : ERD create retailer pending", async () => {
            const adminLogin = new TNTLoginPage(page);
            await adminLogin.gotoLoginAdminPage();
            await adminLogin.loginAdminPage(
                users.adminERD.username,
                users.adminERD.password
            );
            // const createRetailer = new TNTCreateRetail(page);
            await createRetailer.gotoCreateRePage();
            await createRetailer.selectPending();
            await createRetailer.fillShopNme(dataTest.ShopName);
            await createRetailer.fillFirstNme(dataTest.firstName);
            await createRetailer.fillLastNme(dataTest.lastName);
            await createRetailer.fillidTax(dataTest.idTax);

            const loginAura = new LoginPageAura(page);
            const phoneNumber = await loginAura.randomPhoneNumber(10);
            await createRetailer.fillMoblie(phoneNumber);
            const secNumber = await loginAura.randomPhoneNumber(10);
            await createRetailer.fillMoblieSec(secNumber);
            await createRetailer.fillEmail(dataTest.email);
            await createRetailer.fillStoreInfo("TT-DS", "ร้านเบ็ดเตล็ด");
            await createRetailer.fillOpenTime("08", "01");
            await createRetailer.fillCloseTime("10", "01");
            await createRetailer.fillDayWork("อา");
            await createRetailer.fillDayWork("อ");

            await createRetailer.fillPostCode_1(dataTest.postCode);
            await createRetailer.fillSubDistrict_1(dataTest.subdistrict);
            await createRetailer.fillAddress_1(dataTest.address);

            await createRetailer.chooseSameAd();
            await createRetailer.subMitNew();
            await createRetailer.backToHomePAge();
            //เหลือ expect ผลลัพ
            //   await page.getByText("อนุมัติแล้ว").click();
            await expect(
                page.getByRole("cell", { name: phoneNumber }).first()
            ).toBeVisible();
        });

        await test.step("ERD edit retailer at Pending Tab", async () => {
            const editPending = new StatusPending(page);
            //   await editPending.addStore();
            const testData01 = {
                storeName: "PendingShop",
                name: "อิ้งอิ้ง",
                surname: "อิ้งอิ้งอิ้ง",
                color: "GRAPHITE",
                taxNumber: "1234321234562",
                cusType: "TT-DSD",
                storeType: "สถานศึกษา",
                mobileNo: "09403943049",
                secondMobile: "0652361671",
                email: "ink@odds.team",
                postCode: "10900",
                subdistrict: "ลาดยาว",
                address: "19/88",
            };

            await editPending.chooseIds();
            await editPending.editStoreName(testData01.storeName);
            await editPending.editName(testData01.name);
            await editPending.editSurname(testData01.surname);
            await editPending.editTaxNumber(testData01.taxNumber);
            const loginAura = new LoginPageAura(page);
            const phoneNumber = await loginAura.randomPhoneNumber(10);
            await editPending.editMobileNo(phoneNumber);
            const secNumber = await loginAura.randomPhoneNumber(10);
            await editPending.editSecondMobile(secNumber);
            await editPending.editMail(testData01.email);
            //ต้องการกรอกในหน้านี้
            const createRetailer = new TNTCreateRetail(page);
            await createRetailer.fillStoreInfo(
                testData01.cusType,
                testData01.storeType
            );
            await createRetailer.fillOpenTime("07", "00");
            await createRetailer.fillCloseTime("18", "00");
            await createRetailer.fillDayWork("ศ");
            await createRetailer.fillDayWork("อา");
            await createRetailer.fillDayWork("พ");

            await editPending.editFieldPostCode(testData01.postCode);
            await createRetailer.fillSubDistrict_1(testData01.subdistrict);
            await createRetailer.fillAddress_1(testData01.address);
            //   await editPending.editCheckBlockAddress();
            await editPending.clickButton();
        });
        await test.step("ERD edit Pending => Reject", async () => {
            const editPending = new StatusPending(page);
            //   await editPending.addStore();
            await editPending.chooseIds();
            await editPending.selectStatusReject();
            await editPending.popupReject();
            await editPending.clickButton();
            await createRetailer.backToHomePAge();
        });


        await test.step("ERD edit retailer at Reject Tab", async () => {
            const editPending = new StatusPending(page);
            //   await editPending.addStore();
            const testData02 = {
                storeName: "RejectShop-1",
                name: "ปฎิเสธ",
                surname: "นะคะ",
                taxNumber: "1234848383838",
                cusType: "TT-DS",
                storeType: "ซุ้มอาหาร",
                mobileNo: "0904003004",
                secondMobile: "0652361677",
                email: "user3@odds.team",
                postCode: "10230",
                subdistrict: "คันนายาว",
                address: "902",
            };
            await page.getByText('ถูกปฏิเสธ').click();
            await editPending.chooseIds();
            await editPending.editStoreName(testData02.storeName);
            await editPending.editName(testData02.name);
            await editPending.editSurname(testData02.surname);
            await editPending.editTaxNumber(testData02.taxNumber);
            const loginAura = new LoginPageAura(page);
            const phoneNumber = await loginAura.randomPhoneNumber(10);
            await editPending.editMobileNo(phoneNumber);
            const secNumber = await loginAura.randomPhoneNumber(10);
            await editPending.editSecondMobile(secNumber);
            await editPending.editMail(testData02.email);
            //ต้องการกรอกในหน้านี้
            const createRetailer = new TNTCreateRetail(page);
            await createRetailer.fillStoreInfo(
                testData02.cusType,
                testData02.storeType
            );
            await createRetailer.fillOpenTime("09", "08");
            await createRetailer.fillCloseTime("06", "02");
            await createRetailer.fillDayWork("ศ");
            await createRetailer.fillDayWork("อา");
            await createRetailer.fillDayWork("พ");
            await createRetailer.fillDayWork("พฤ");

            await editPending.editFieldPostCode(testData02.postCode);
            await createRetailer.fillSubDistrict_1(testData02.subdistrict);
            await createRetailer.fillAddress_1(testData02.address);
            //   await editPending.editCheckBlockAddress();
            await editPending.clickButton();
            await createRetailer.backToHomePAge();
        });
        await test.step("edit status Reject => Approve", async () => {
            const editPending = new StatusPending(page);
            //   await editPending.addStore();
            await page.getByText('ถูกปฏิเสธ').click();
            await editPending.chooseIds();
           
            await editPending.selectStatusApprove();
            // await page.getByTestId('status').getByRole('combobox').click();
            // await page.getByRole('option', { name: 'อนุมัติ' }).click();
            await page.getByRole('combobox').click();
            await page.getByRole('option', { name: 'เอกสารที่อัปโหลดหายไป' }).click();
            // await page.getByPlaceholder('แสดงความคิดเห็น').click();
            await page.getByPlaceholder('แสดงความคิดเห็น').fill('test');
            await page.getByPlaceholder('แสดงความคิดเห็น').press('Enter');
            await page.getByTestId('Approved').click();
            // await editPending.popupReject();
            await editPending.clickButton();
            await createRetailer.backToHomePAge();
        });

        await test.step("ERD edit retailer at Approve Tab", async () => {
            const editPending = new StatusPending(page);
            //   await editPending.addStore();
            const testData03 = {
                storeName: "RejectShop-1",
                name: "อนุมัติ",
                surname: "แล้วค่ะ",
                taxNumber: "1239495843022",
                cusType: "TT-DS",
                storeType: "ซุ้มอาหาร",
                mobileNo: "0904003004",
                secondMobile: "0652361677",
                email: "user3@odds.team",
                postCode: "10230",
                subdistrict: "คันนายาว",
                address: "902",
            };
            await page.getByText('อนุมัติแล้ว').click();
            await editPending.chooseIds();
            await editPending.editStoreName(testData03.storeName);
            await editPending.editName(testData03.name);
            await editPending.editSurname(testData03.surname);
            await editPending.editTaxNumber(testData03.taxNumber);
            const loginAura = new LoginPageAura(page);
            const phoneNumber = await loginAura.randomPhoneNumber(10);
            await editPending.editMobileNo(phoneNumber);
            const secNumber = await loginAura.randomPhoneNumber(10);
            await editPending.editSecondMobile(secNumber);
            await editPending.editMail(testData03.email);
            //ต้องการกรอกในหน้านี้
            const createRetailer = new TNTCreateRetail(page);
            await createRetailer.fillStoreInfo(
                testData03.cusType,
                testData03.storeType
            );
            await createRetailer.fillOpenTime("03", "01");
            await createRetailer.fillCloseTime("09", "05");
            // await createRetailer.fillDayWork("ศ");
            await createRetailer.fillDayWork("อา");
            await createRetailer.fillDayWork("พ");
            await createRetailer.fillDayWork("พฤ");

            await editPending.editFieldPostCode(testData03.postCode);
            await createRetailer.fillSubDistrict_1(testData03.subdistrict);
            await createRetailer.fillAddress_1(testData03.address);
            //   await editPending.editCheckBlockAddress();
            await editPending.clickButton();
            await createRetailer.backToHomePAge();
            //เหลือ dropdown อำเภอ ประเภทลค
        });
    });
});

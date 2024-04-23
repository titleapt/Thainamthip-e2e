const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TNTCreateRetail } = require("../../pageObject/create-retailer");
const { LoginPage } = require("../../pageObject/login-role-erd");
const { LoginPageAura } = require("../../pageObject/allCase/aura-web");
const { users } = require("../../data-test/data.json");
const { log } = require("console");
const { setTimeout } = require("timers");

test.describe("Case : Retiler สามารถ Login Aura ได้ สำเร็จ", async () => {
  test("User สามารถสร้างร้านค้าได้ => Login OTP ครั้งแรกสำเร็จ", async ({ page }) => {
    const dataTest = {
      ShopName: "AllShopTest-2",
      firstName: "Jame",
      lastName: "smith",
      idTax: "1320701349693",
      // mobileNo: "0629222222",
      // mobileSec: "0930213096",
      email: "cake@odds.team",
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
    //   1.ERD เพิ่มข้อมูลร้านค้า  สำเร็จ และนำไป Reset Password => Login Aura
    await test.step(" CASE : ERD เพิ่มข้อมูลร้านค้า  สำเร็จโดยเลือก สถานะเป็น Approve และกรอก ข้อมูลครบถ้วน", async () => {
      const adminLogin = new TNTLoginPage(page);
      await adminLogin.gotoLoginAdminPage();
      await adminLogin.loginAdminPage(
        users.adminERD.username,
        users.adminERD.password
      );
      const createRetailer = new TNTCreateRetail(page);
      await createRetailer.gotoCreateRePage();
      await createRetailer.selectApprove();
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
      await page.getByText("อนุมัติแล้ว").click();
      await expect(page.getByRole("cell", { name: phoneNumber })).toBeVisible();

      // Reset Password Aura By OTP
      await page.goto("https://tnt-retailer-dev.odd.works/auth");
      // await page
      //   .getByRole("button", {
      //     name: "notFound ร้านค้าปลีก ค้นหาและทำการสั่งซื้อสินค้าที่คุณต้องการ",
      //   })
      //   .click();
      // await page.getByLabel("หมายเลขโทรศัพท์มือถือ*").click();
      await page.getByLabel("หมายเลขโทรศัพท์มือถือ*").fill(phoneNumber);
      await page.getByRole("button", { name: "ถัดไป" }).click();
      await page.waitForTimeout(3000);
      await loginAura.fillOTPByNum(phoneNumber);
      await page.getByRole("button", { name: "ยืนยัน" }).click();
      await page.waitForTimeout(3000);
      // await page
      //   .locator("app-input-password")
      //   .filter({ hasText: /^รหัสผ่าน$/ })
      //   .getByPlaceholder("รหัสผ่าน")
      //   .click();
      await page
        .locator("app-input-password")
        .filter({ hasText: /^รหัสผ่าน$/ })
        .getByPlaceholder("รหัสผ่าน")
        .fill("P@ssw0rd");
      // await page
      //   .locator("app-input-password")
      //   .filter({ hasText: "ยืนยันรหัสผ่าน" })
      //   .getByPlaceholder("รหัสผ่าน")
      //   .click();
      await page
        .locator("app-input-password")
        .filter({ hasText: "ยืนยันรหัสผ่าน" })
        .getByPlaceholder("รหัสผ่าน")
        .fill("P@ssw0rd");
      await page.locator(`//button[@type='submit']`).click({timeout: 60000});
      await expect(page.locator(`//html/body/app-root/app-set-password/div/div[3]/form/div[2]/div/div/div`)).toBeHidden();
      // await page.waitForTimeout(3000);
      await expect(page.getByText('รายการสินค้า')).toBeVisible();
     
    });
  });
  test("กรณีล็อคอินเข้าเว็ป Aura โดยมี password แล้ว", async ({ page }) => {
    const loginAura = new LoginPageAura(page);
    const retailerLogin = new LoginPage(page);

    await test.step("ล็อคอินเข้าเว็ป Aura", async () => {
      await retailerLogin.gotoWebAura();
      await loginAura.pressButtonRetailer();
      await loginAura.inputFieldPhonenumber();
      await loginAura.pressButtonNext();
      await loginAura.inputFieldPasswordAura();
      await loginAura.pressButtonNext();
    });
  });
});

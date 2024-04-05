const { test, expect } = require("@playwright/test");
const { users } = require("../../data-test/data.json");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { AddStockistPage } = require("../../pageObject/tnt-add-stockist-page");

const testData = {
  email: "aaa@gmail.com",
  logo: "./../../data-test/image1.png",
  store_name: "เจริญสุข",
  registered_name: "เจริญสุข",
  tax_id: "1-1111-11111-11-1",
  first_name: "มีสุข",
  last_name: "ลืมเมือง",
  tel_no: "0879876654",
  bank_account_name: "มีสุข ลืมเมือง",
  bank: "ธนาคารทิสโก้",
  account_no: "111111111111111111",
  postcode: "10400",
  sub_district: "ดินแดง",
  address: "404/04"
  
};
test.describe("สร้างข้อมูลร้านค้า ได้สำเร็จ", async () => {
  test("เพิ่มข้อมูลร้านค้า", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);

    await test.step("ตรวจสอบการเข้าหน้าเพิ่มร้านค้า", async () => {
      await adminLogin.gotoLoginAdminPage();
      await page.locator("#kc-current-locale-link").click();
      await page.getByRole("link", { name: "ไทย" }).click();
      await adminLogin.loginAdminPage(
        users.adminEBD.username,
        users.adminEBD.password
      );
    });

    await test.step("ตรวจสอบการเข้าหน้าเพิ่มร้านค้า", async () => {
      await addStockist.clickButtonAddStockist();
    });

    await test.step("ตรวจสอบการกรอกข้อมูลการสร้างบัญชี Aura", async () => {
      await addStockist.inputEmail(testData.email);
      await addStockist.uploadLogo(testData.logo);
    });

    await test.step("ตรวจสอบการกรอกข้อมูลผู้ลงทะเบียน", async () => {
      await addStockist.inputStoreName(testData.store_name);
      await addStockist.inputRegisteredName(testData.registered_name);
      await addStockist.inputTaxId(testData.tax_id);
      await addStockist.inputFirstName(testData.first_name);
      await addStockist.inputLastName(testData.last_name);
      await addStockist.inputTelNo(testData.tel_no);
      await addStockist.inputNameAccount(testData.bank_account_name);
      await addStockist.chooseYourBank(testData.bank);
      await addStockist.inputNoAccount(testData.account_no);
    });

    await test.step("ตรวจสอบการกรอกข้อมูลที่ตั้งร้านค้า", async () => {
      await addStockist.inputPostCode(testData.postcode);
      await page.waitForTimeout(1000);
      await addStockist.chooseYourSubDistrict(testData.sub_district);
      await addStockist.inputAddress(testData.address)
    });

    await test.step("ตรวจสอบการกด check box เมื่อเป็นที่อยู่เดียวกัน", async () => {
      await addStockist.checkboxSameAddress();
      await page.waitForTimeout(2000);
    });

    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลครบแล้ว", async () => {
      await addStockist.clickOkButton();
        await page.waitForTimeout(10000);
    });

  });
});

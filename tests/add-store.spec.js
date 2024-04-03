const { test, expect } = require("@playwright/test");
const { users } = require("../../data-test/data.json");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { AddStockistPage } = require("../../pageObject/add-stockist-page");
const { exec } = require("child_process");

const testData = {
  email: "g@email.com",
  image: "./../../data-test/uploadForLogo.png",
  store_name: "เจริญสุข",
  registered_name: "เจริญสุข",
  tax_id: "1-2313-12313-13-11",
  first_name: "มีสุข",
  last_name: "ลืมเมือง",
  tel_no: "0910030744",
  name_account: "มีสุข ลืมเมิง",
  bank_account: "ธนาคารกรุงศรีอยุธยา",
  number_account: "123131311313",
  passcode: "20000",
  district: "บ้านโขด",
  address: "404/04"
};

test.describe("สร้างข้อมูลร้านค้า ได้สำเร็จ", async () => {
  test("สร้างข้อมูลร้านค้าด้วยการกดปุ่มเพิ่มข้อมูลร้านค้า", async ({
    page,
  }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);

    await test.step("ผู้ใช้งานทำการ login ด้วย Role eBD", async () => {
      await adminLogin.gotoLoginAdminPage();
      await page.locator("#kc-current-locale-link").click();
      await page.getByRole("link", { name: "ไทย" }).click();
      await adminLogin.loginAdminPage(
        users.adminEBD.username,
        users.adminEBD.password
      );
    });
    await test.step("ผู้ใช้งานต้องการเพิ่มร้านค้าส่ง", async () => {
      await addStockist.clickButtonAddStockist();
    });
    await test.step("ผู้ใช้กรอกข้อมูลร้านค้าในส่วนของข้อมูลการสร้างบัญชี Aura", async () => {
      await addStockist.inputEmail(testData.email);
      await addStockist.uploadImage(testData.image)
      await page.waitForTimeout(5000);

      // await expect(page.locator('//*[@id="1"]').isVisible());
    });

    await test.step('ผู้ใช้กรอกข้อมูลร้านค้าในส่วนของข้อมูลผู้ลงทะเบียน', async() => {
      await addStockist.inputStoreName(testData.registered_name)
      await addStockist.inputRegisteredName(testData.registered_name)
      await addStockist.inputTaxId(testData.tax_id)
      await addStockist.inputFirstName(testData.first_name)
      await addStockist.inputLastName(testData.last_name)
      await addStockist.inputTelNo(testData.tel_no)
      await addStockist.inputNameAccount(testData.name_account)
      await addStockist.chooseYourBank()
      await page.waitForTimeout(5000);
      await addStockist.inputNumberAccount(testData.number_account);
    });
    // await test.step('ผู้ใช้กรอกข้อมูลร้านค้าในส่วนของที่ตั้งร้านค้า', async() => {
    //   await page.locator("#postCode").click();
    //   await page.locator("#postCode").fill("10230");
    //   await page.waitForTimeout(2000);
    //   await page.getByRole("combobox").nth(1).click();
    //   await page.getByRole("option", { name: "ลาดพร้าว" }).click();
    // });
    // await test.step('ผู้ใช้กรอกข้อมูลร้านค้าในส่วนของที่เก็บเงินเมื่อกด checkbox', async() => {
    //   await page.getByRole("checkbox").check();
    //   await page.waitForTimeout(2000);
    // });
  });
});

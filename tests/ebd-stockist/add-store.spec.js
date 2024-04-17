<<<<<<< HEAD
const { test, expect } = require('@playwright/test');
const { users } = require('../../data-test/data.json');
const { TNTLoginPage } = require('../../pageObject/tnt-login-page');

test.describe('สร้างข้อมูลร้านค้า ได้สำเร็จ', async () => {
    test('เพิ่มข้อมูลร้านค้า', async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
        await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
        await page.getByRole('link', { name: 'เพิ่มร้านค้าส่ง' }).click();
        // input(add-stockist)
        await page.getByPlaceholder('กรอกอีเมล').fill('abcd@email.com');

        await page.locator('div').filter({ hasText: /^เพิ่มไฟล์$/ }).nth(3).click();
        await page.locator('//*[@name="image"]').setInputFiles('../data-test/logo.png');

        await page.getByPlaceholder('กรอกชื่อร้านค้า').fill('เจริญสุข');
        await page.getByPlaceholder('กรอกชื่อที่จดทะเบียน').fill('เจริญสุข');
        await page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').fill('1-2313-12313-13-11');
        await page.getByPlaceholder('กรอกชื่อ', { exact: true }).fill('มีสุข');
        await page.getByPlaceholder('กรอกนามสกุล').fill('ลืมเมือง');
        await page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').fill('085-6740874');
        await page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน').fill('มีสุข ลืมเมือง');
        await page.locator('ng-select').filter({ hasText: 'เลือกธนาคารบัญชีรับเงิน' }).locator('span').first().click();
        await page.getByRole('option', { name: 'ธนาคารกรุงศรีอยุธยา' }).click();
        await page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน').fill('123131311313');
 
        await page.locator('#postCode').click();
        await page.locator('#postCode').fill('10230');
        await page.waitForTimeout(2000)

        await page.getByRole('combobox').nth(1).click();
        await page.getByRole('option', { name: 'ลาดพร้าว' }).click();

        await page.waitForTimeout(2000)
        await page.getByRole('checkbox').check();
    });
});
=======
const { test, expect } = require("@playwright/test");
const { users } = require("../../data-test/data.json");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { AddStockistPage } = require("../../pageObject/tnt-add-stockist-page");

const testData = {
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
test.describe("ตรวจสอบการสร้างข้อมูลร้านค้าได้สำเร็จ โดยที่อยู่เป็นที่เดียวกับที่อยู่สำหรับการเรียกเก็บเงิน", async () => {
  test("เพิ่มข้อมูลร้านค้า", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);    

    await test.step("ตรวจสอบการ login ด้วย role eBD", async () => {
      await adminLogin.gotoLoginAdminPage();
      await adminLogin.loginAdminPage(
        users.adminEBD.username,
        users.adminEBD.password
      );
    });
    await test.step("ตรวจสอบการกดปุ่มเพิ่มร้านค้า", async () => {
      await addStockist.clickButtonAddStockist();
    });

    await test.step("ตรวจสอบการกรอกข้อมูลการสร้างบัญชี Aura", async () => {
      await addStockist.inputEmail('#*');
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
      await page.waitForTimeout(400);
      await addStockist.chooseYourSubDistrict(testData.sub_district);
      await addStockist.inputAddress(testData.address)
    });

    await test.step("ตรวจสอบการกด check box เมื่อเป็นที่อยู่เดียวกับร้านค้า", async () => {
      await addStockist.checkboxSameAddress();
    });

    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลครบแล้ว", async () => {
      await addStockist.clickOkButton();
      await page.waitForTimeout(1000)
    });
  });
});
>>>>>>> main

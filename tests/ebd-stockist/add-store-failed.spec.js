const { test, expect } = require("@playwright/test");
const { users } = require("../../data-test/data.json");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { AddStockistPage } = require("../../pageObject/tnt-add-stockist-page");
const { TNTErrormessage } = require('../../pageObject/tnt-eBD-failed');

const testData = {
  logo: "./../../data-test/image1.png",
  store_name: "เจริญสุข",
  registered_name: "เจริญสุข",
  tax_id: "1-1111-11111-11-1",
  tax_id_not_complete: "1-2345",
  first_name: "มีสุข",
  last_name: "ลืมเมือง",
  tel_no: "0879876654",
  tel_no_not_complete: "12345",
  bank_account_name: "มีสุข ลืมเมือง",
  bank: "ธนาคารทิสโก้",
  account_no: "111111111111111111",
  postcode: "10400",
  sub_district: "ดินแดง",
  address: "404/04"
  
};
test.describe("ตรวจสอบการสร้างข้อมูลร้านค้าไม่สำเร็จ", async () => {
  test("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยไม่ได้กรอกข้อมูลในส่วนของผู้ลงทะเบียน", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);  
    const errorMessage = new TNTErrormessage(page)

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
      await page.waitForTimeout(1000)
    });

    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลแล้ว", async () => {
      await addStockist.clickOkButton();
      await errorMessage.checkErrorMessageStore('ชื่อร้านค้า*กรุณากรอกข้อมูล')
    });
  });
  test("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยไม่ได้กรอกข้อมูลในส่วนของที่ตั้งร้านค้า", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);  
    const errorMessage = new TNTErrormessage(page)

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
    });

    await test.step("ตรวจสอบการกด check box เมื่อเป็นที่อยู่เดียวกับร้านค้า", async () => {
      await addStockist.checkboxSameAddress();
      await page.waitForTimeout(1000)
    });

    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลแล้ว", async () => {
      await addStockist.clickOkButton();
      await errorMessage.checkErrorMessageAddress('กรุณากรอกข้อมูล')
    });
  });
  test("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยไม่ได้กรอกข้อมูลในส่วนของที่อยู่สำหรับการเรียกเก็บเงิน", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);  
    const errorMessage = new TNTErrormessage(page)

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
    });
    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลแล้ว", async () => {
      await addStockist.clickOkButton();
      await errorMessage.errormessageBillingAddress('กรุณากรอกข้อมูล')
    });
  });
  test("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยกรอกเลขประจำตัวผู้เสียภาษีอากรไม่ครบ", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);  
    const errorMessage = new TNTErrormessage(page)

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
      await addStockist.inputTaxId(testData.tax_id_not_complete);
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
    });
    await test.step("ตรวจสอบการกด check box เมื่อเป็นที่อยู่เดียวกับร้านค้า", async () => {
        await addStockist.checkboxSameAddress();
        await page.waitForTimeout(1000)
      });
    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลแล้ว", async () => {
      await addStockist.clickOkButton();
      await errorMessage.errormessageTaxIdNotComplete('จำนวนขั้นต่ำ 13 ตัว')
    });
  });
  test("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยกรอกหมายเลขโทรศัพท์ไม่ครบ", async ({ page }) => {
    const adminLogin = new TNTLoginPage(page);
    const addStockist = new AddStockistPage(page);  
    const errorMessage = new TNTErrormessage(page)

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
      await addStockist.inputTelNo(testData.tel_no_not_complete);
      await addStockist.inputNameAccount(testData.bank_account_name);
      await addStockist.chooseYourBank(testData.bank);
      await addStockist.inputNoAccount(testData.account_no);
    });
    await test.step("ตรวจสอบการกรอกข้อมูลที่ตั้งร้านค้า", async () => {
      await addStockist.inputPostCode(testData.postcode);
      await page.waitForTimeout(400);
      await addStockist.chooseYourSubDistrict(testData.sub_district);
    });
    await test.step("ตรวจสอบการกด check box เมื่อเป็นที่อยู่เดียวกับร้านค้า", async () => {
        await addStockist.checkboxSameAddress();
        await page.waitForTimeout(1000)
      });
    await test.step("ตรวจสอบการกดปุ่มตกลงเมื่อกรอกข้อมูลแล้ว", async () => {
      await addStockist.clickOkButton();
      await errorMessage.errormessageTelNoNotComplete('จำนวนขั้นต่ำ 10 ตัว')
    });
  });
});

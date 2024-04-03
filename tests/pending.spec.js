const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pageObject/login-role-erd");
const { users } = require("../data-test/data.json");
const { StatusPending } = require("../pageObject/tap-pending");

const testData = {
  storeName: "มีขนม",
  name: "อิ้งอิ้ง",
  surname: "อิ้งอิ้งอิ้ง",
  color: "GRAPHITE",
  taxNumber: "1234321234567",
  mobileNo: "0678795745",
  secondMobile: "0652361671",
  email: "ink@odds.team",
  postCode: "10900",
  subdistrict: "10900",
  address: "19/88",
};

test.describe("Role ERD ต้องการแก้ไขข้อมูลแท็ปรอดำเนินการ", async () => {

  test("ต้องการแก้ไขข้อมูลแท็ปรอดำเนินการ โดยไม่เปลี่ยนสถานะ", async ({ page }) => {
    const erdLogin = new LoginPage(page);
    const editPending = new StatusPending(page);

    await test.step("ล็อกอินเข้าสู่ระบบ role ERD", async () => {
      await erdLogin.gotoLoginPage();
      await page.locator("#kc-current-locale-link").click();
      await page.getByRole("link", { name: "ไทย" }).click();
      await erdLogin.loginRoleERD(users.adminERD.username, users.adminERD.password);
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.chooseIds();
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumber);
      await editPending.editMobileNo(testData.mobileNo);
      await editPending.editSecondMobile(testData.secondMobile);
      await editPending.editMail(testData.email);
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลร้านค้า", async () => {
      await editPending.editSelectFieldCustomerType();
      await editPending.inputFieldCustomerType();
      await editPending.editSelectFieldStoreType();
      await editPending.inputFieldStoreType();
      await editPending.editSelectFieldStarHours();
      await editPending.inputFieldStarHours();
      await editPending.editSelectFieldStarMin();
      await editPending.inputFieldStarMin();
      await editPending.editSelectFieldEndHours();
      await editPending.inputFieldEndHours();
      await editPending.editSelectFieldEndMin();
      await editPending.inputFieldEndMin();
      await editPending.editSelectFieldDayOpen1();
      await editPending.editSelectFieldDayOpen2();  
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อที่อยู่สำหรับการจัดส่ง", async () => {
      await editPending.editFieldPostCode(testData.postCode);
      await editPending.editSelectFieldSubdistrict();
      await editPending.inputFieldSubdistrict();
      await editPending.editFieldAddress(testData.address);
      await editPending.editCheckBlockAddress();
      await editPending.clickButton();
    });
  });
  test("ต้องการแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นอนุมัติ", async ({ page }) => {
    const erdLogin = new LoginPage(page);
    const editPending = new StatusPending(page);

    await test.step("ล็อกอินเข้าสู่ระบบ role ERD", async () => {
      await erdLogin.gotoLoginPage();
      await page.locator("#kc-current-locale-link").click();
      await page.getByRole("link", { name: "ไทย" }).click();
      await erdLogin.loginRoleERD(users.adminERD.username, users.adminERD.password);
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อสถานะ", async () => {
      await editPending.chooseIds();
      await editPending.editSelectStatus();
      await editPending.selectApprove();
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumber);
      await editPending.editMobileNo(testData.mobileNo);
      await editPending.editSecondMobile(testData.secondMobile);
      await editPending.editMail(testData.email);
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลร้านค้า", async () => {
      await editPending.editSelectFieldCustomerType();
      await editPending.inputFieldCustomerType();
      await editPending.editSelectFieldStoreType();
      await editPending.inputFieldStoreType();
      await editPending.editSelectFieldStarHours();
      await editPending.inputFieldStarHours();
      await editPending.editSelectFieldStarMin();
      await editPending.inputFieldStarMin();
      await editPending.editSelectFieldEndHours();
      await editPending.inputFieldEndHours();
      await editPending.editSelectFieldEndMin();
      await editPending.inputFieldEndMin();
      await editPending.editSelectFieldDayOpen1();
      await editPending.editSelectFieldDayOpen2();  
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อที่อยู่สำหรับการจัดส่ง", async () => {
      await editPending.editFieldPostCode(testData.postCode);
      await editPending.editSelectFieldSubdistrict();
      await editPending.inputFieldSubdistrict();
      await editPending.editFieldAddress(testData.address);
      await editPending.editCheckBlockAddress();
      await editPending.clickButton();
    });
  });
});

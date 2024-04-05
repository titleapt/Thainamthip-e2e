const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json');
const { fieldInformation } = require("../pageObject/info-page");
const { homePage } = require('../pageObject/home-Page');

//ร้านค้า ID : 175
const inputFiled = {
    ShopName: "เทสชื่อร้านสาขา2",
    firstName: "เทสชื่อ",
    lastName: "เทสนามสกุล",
    taxId: "1111122222333",
    mobileNo: "0914144069",
    mobileSec: "0909091234",
    email: "test@test.com",
    cusType: "TT-DS",
    storeType: "ร้านเบ็ดเตล็ด",
    openHours: "08",
    openMin: "00",
    closeH: "20",
    closeM: "30",
    postCode: "10230",
    subdistrict: "ลาดพร้าว",
    address: "100/226",
    billpoCode: "10230",
    billsubdistrict: "ลาดพร้าว",
    billaddress: "100/226",
  };


test.describe('senario การแก้ไขข้อมูล', () => {
    test.beforeEach('เข้าสู่ระบบหน้า AURA และไปที่ tab อนุมัติ ',async ({ page }) => {
        const adminLogin = new TNTLoginPage(page);
        await adminLogin.gotoLoginAdminPage();
        await adminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        await page.waitForTimeout(2000);
        await page.getByText('อนุมัติแล้ว').click();
        await page.waitForTimeout(2000);
        await page.getByRole('row', { name: 'ID: 175'}).getByRole('button').click();
        await page.waitForTimeout(2000);
    });
    test('แก้ไขข้อมูล ', async ({ page }) => {
        await test.step('Step 1: แก้ไขชื่อร้าน', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editShopName(inputFiled.ShopName);
        });
        await test.step('Step 2: แก้ไขชื่อ', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editFirstName(inputFiled.firstName);
        });
        await test.step('Step 3: แก้ไขนามสกุล', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editLastName(inputFiled.lastName);
        });
        await test.step('Step 4: แก้ไขเลขเสียภาษี', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editTaxId(inputFiled.taxId);
        });
        await test.step('Step 5: แก้ไขประเภทร้านค้า', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editTypeStore();
        });
        await test.step('Step 6: แก้ไขเวลาเปิด-ปิด', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editStartHR();
            await editInformation.editStartMin();
            await editInformation.editEndHR();
            await editInformation.editEndtMin();
        });
        await test.step('Step 7: แก้ไขวันเปิด(ส-อา)', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editOpenDay();
        });
        await test.step('Step 8: แก้ไขที่อยู่', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editPostCode(inputFiled.postCode);
            await editInformation.editSubDistrict();
            await editInformation.editAddress(inputFiled.address);
        });
        await test.step('Step 9: เลือกที่อยู่รับบิลเป็นที่อยู่เดียวกันกับที่อยู่จัดส่ง', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.editToSameAddress();
        });
        await test.step('Step 10: บันทึก', async () => {
            const editInformation = new fieldInformation(page);
            await editInformation.submit();
        });
    });
    test('เปลี่ยนสถานะ', async ({ page }) => {
        await test.step('Step 1: เปลี่ยนสถานะเป็นปฏิเสธ', async () => {
            const changeStatusReject = new fieldInformation(page);
            await changeStatusReject.changeStatus();
        });
    });
});
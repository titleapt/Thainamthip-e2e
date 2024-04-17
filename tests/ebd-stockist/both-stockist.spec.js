const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { users } = require("../../data-test/data.json");
<<<<<<< HEAD

test.describe("ตรวจสอบการทำหน้าข้อมูลร้านค้าของผู้ใช้งาน", async () => {
  test.beforeEach("ไปหน้าแก้ไขข้อมูลร้านค้าด้วยไอคอนดินสอแก้ไข",async ({ page }) => {
      const adminLogin = new TNTLoginPage(page);
      await adminLogin.gotoLoginAdminPage();
      await page.locator("#kc-current-locale-link").click();
      await page.getByRole("link", { name: "ไทย" }).click();
      await adminLogin.loginAdminPage(
        users.adminEBD.username,
        users.adminEBD.password
      );
      await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
      await page.getByText("ทั้งหมด").click();
      await page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/i[1]`).click();
      await page.locator(`//button[text()='ข้อมูลร้านค้า']`).click();
    }
  );
  test("กรณีกดใช้งาน toggle ให้เปิดการใช้งาน", async ({ page }) => {
    await page.locator(`[id="flexSwitchCheckChecked"]`).click();
  });

  test("แก้ไข email ของร้านค้า", async ({ page }) => {
    //await page.locator(`[id="email"]`).click();
    await page.locator(`[id="email"]`).fill("1abcd@email.com");
  });

  test("แก้ไข Logo ของร้านค้า", async ({ page }) => {  
    test.slow(100000);
    const hasDeleteButton = await page.locator(`//div[@class='del']//img[1]`).isVisible();
        await page.waitForTimeout(1000);
        if (hasDeleteButton) {
            await page.locator(`//div[@class='del']//img[1]`).click();
            await page.locator(`//button[text()='ลบ']`).click();
            await expect(page).locator(`//div[@class='del']//img[1]`).not.toBeVisible();
        }
        const filePath = '../../../data-test/image1.png';
        await page.setInputFiles('input[type=file]', filePath);
        await page.pause();
    })

    test("เลือกธนาคาร", async ({ page }) => {
        await page.getByTitle('Clear all').first().click();
        await page.locator('.ng-arrow-wrapper').first().click();
        await page.getByRole('option', { name: 'ธนาคารทหารไทยธนชาต'}).click();
    })


});
=======
const { TNTEditPage } = require("../../pageObject/tnt-edit-page");
const { TNTDashboardPage } = require("../../pageObject/tnt-dashboard-page");


const dataInformation = {
    shopName: 'ร้านปาร์ค',
    registeredName: 'ร้านปาร์ค',
    taxId: '1-1111-11111-11-1',
    firstName: 'บุญมี',
    lastName: 'กรรมบัง',
    phoneNumber: '080-0000000',
    bankAccountName: 'มารวย',
    bank: 'ธนาคารกรุงไทย',
    bankAccountNo: '1110001111',
}
const dataShopAddress = {
    shopPostCode: '10400',
    shopSubdistrict: 'ดินแดง',
    shopAddress: '11111',
}
const dataBillingAddress = {
    billngPostcode: '10400',
    billngSubdistrict: 'ดินแดง',
    billingAddress: '11111',
}
test.beforeEach('เข้าสู่ระบบด้วย eBD ได้สำเร็จ', async ({ page }) => {
    const login = new TNTLoginPage(page);

    await login.gotoLoginAdminPage();
    await login.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
    await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
});

test.describe('ผู้ใช้งานต้องการแก้ไขข้อมูลร้านค้าส่ง', async () => {
    test('กรณีผู้ใช้งานแก้ไขข้อมูลร้านค้าส่งได้สำเร็จ', async ({ page }) => {
        const InformationStockist = new TNTEditPage(page);
        const DashboardStockist = new TNTDashboardPage(page);
        await test.step('กดปุ่มแก้ไขที่หน้ารายการ', async () => {
            await page.locator(`(//div[@class='tab-section']//div)[3]`).click();
            await expect(page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
            await page.waitForTimeout(500);
            await DashboardStockist.gotoStockistPageByEditBtn();

        });
        await page.waitForTimeout(1500);
        await test.step("แก้ไขข้อมูลการสร้างบัญชี Aura", async () => {
            const element = page.locator('//div[@class=\'del\']//img[1]');
            if (await element.isVisible()) {
                await page.locator(`//div[@class=\'del\']//img[1]`).click();
                await page.locator(`//button[text()='ลบ']`).click();
                const filePath = './../../data-test/upload-file.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(3000);
            } else {
                const filePath = './../../data-test/upload-file.png';
                await page.setInputFiles('input[type=file]', filePath);
                await page.waitForTimeout(3000);
            }
        });
        await test.step('แก้ไขข้อมูลผู้ลงทะเบียน', async () => {
            await InformationStockist.editStoreName(dataInformation.shopName);
            await InformationStockist.editRegisteredName(dataInformation.registeredName);
            await InformationStockist.editTaxID(dataInformation.taxId);
            await InformationStockist.editFirstNameAndLastName(dataInformation.firstName, dataInformation.lastName);
            await InformationStockist.editMobilePhoneNo(dataInformation.phoneNumber);
            await InformationStockist.editBankAccountName(dataInformation.bankAccountName);
            await InformationStockist.editBankServiceProvider(dataInformation.bank);
            await InformationStockist.editBankAccountNo(dataInformation.bankAccountNo);
        });
        await test.step('แก้ไขที่ตั้งร้านค้า', async () => {
            const shopAddressStockist = new TNTEditPage(page);
            await shopAddressStockist.editPostCode(dataShopAddress.shopPostCode);
            await page.waitForTimeout(1000);
            await shopAddressStockist.editSubdistrict(dataShopAddress.shopSubdistrict);
            await shopAddressStockist.editAddress(dataShopAddress.shopAddress);
        });
        await test.step('แก้ไขที่อยู่สำหรับการเรียกเก็บเงิน', async () => {
            const billingAddressStockist = new TNTEditPage(page);
            await billingAddressStockist.checkbox(dataBillingAddress.billngPostcode);
            await page.waitForTimeout(1000);
            await billingAddressStockist.editbillingPostCode(dataBillingAddress.billngSubdistrict);
            await billingAddressStockist.editbillingAddress(dataBillingAddress.billingAddress);
        });
        await test.step('กดปุ่มบันทึก', async () => {
            const clickSaveButton = new TNTEditPage(page);
            await page.waitForTimeout(1000);
            await clickSaveButton.buttonSaveedit();
        });
    });

});
test.afterEach(async ({ page }) => {
    await test.step('Logout', async () => {
        await page.locator('app-nav-bar i').nth(2).click();
        await page.getByText('ออกจากระบบ').click();
        await page.getByRole('button', { name: 'ตกลง' }).click();

    });
});


>>>>>>> main

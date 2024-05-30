// const { test, expect } = require("@playwright/test");
// const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
// const { Manufacturer } = require('../../../pageObject/oa1/Manufacturer')
// const { TabCreategory } = require('../../../pageObject/oa1/tab-category');
// const { users } = require("../../../data-test/data.json");
// const { TNTBrandOA } = require("../../../pageObject/oa1/brand-oa1");
// const { AdminPage } = require("../../../pageObject/oa1/admin-page");


// test.describe("senario : Failed Case", () => {
//     test.beforeEach("เข้าสู่ระบบหน้า AURA ของ role :OA ", async ({ page }) => {
//         const adminLoginOA = new TNTLoginPage(page);
//         await adminLoginOA.gotoLoginAdminPage();
//         await adminLoginOA.loginAdminPage(
//             users.adminOA1.username,
//             users.adminOA1.password
//         );
//     });

//     test('product OA failed', async ({page}) => {
//         const OAhomepage = new AdminPage(page);
//         await test.step('Case : ผู้ใช้ไม่สามารถ เพิ่มแบรนด์ได้ กรณีที่ ผู้ใช้ ไม่กรอกข้อมูล แล้วกดบันทึก', async () => {
//             const OAaddBrand = new TNTBrandOA(page);
//             await OAaddBrand.Brandtap();
//             await OAaddBrand.addBrandbutton();
//             await OAaddBrand.buttonSaveedit();
//             const CheckErrorMessage = new TNTBrandOA(page);
//             await CheckErrorMessage.errormessageEditBrand_Suppliers('กรุณากรอกข้อมูล');
//             await CheckErrorMessage.errormessageEditBrand_brandNameTH('กรุณากรอกข้อมูล');
//             await CheckErrorMessage.errormessageEditBrand_brandNameEN('กรุณากรอกข้อมูล');
//             await OAhomepage.backHomepageAdmin();
//         });
//         await test.step("Case : ผู้ใช้ แก้ไข แบรนด์ไม่สำเร็จ กรณีที่ ผู้ใช้ ลบข้อมูลที่กรอก แล้วกดบันทึก", async () => {
//             const OAaddBrand = new TNTBrandOA(page);
//                 await OAaddBrand.Brandtap();
//                 await OAaddBrand.editBrandbutton();
//                 await OAaddBrand.fillBrandname('');
//                 await OAaddBrand.fillBrandnameEN('');
//                 await OAaddBrand.clearManufaturer();
//                 await OAaddBrand.buttonSaveedit();
//                 const CheckErrorMessage = new TNTBrandOA(page);
//                 await CheckErrorMessage.errormessageEditBrand_Suppliers('กรุณากรอกข้อมูล');
//                 await CheckErrorMessage.errormessageEditBrand_brandNameTH('กรุณากรอกข้อมูล');
//                 await CheckErrorMessage.errormessageEditBrand_brandNameEN('กรุณากรอกข้อมูล');
//                 await OAhomepage.backHomepageAdmin();
//         });

//         await test.step('CASE : ผู้ใช้ไม่สามารถ สร้างหมวดหมู่ได้ กรณีที่ ผู้ใช้ ไม่กรอกข้อมูล แล้วกดบันทึก', async () => {
//             const tabCategory = new TabCreategory(page);
//                 await tabCategory.goToTabCategory();
//                 await tabCategory.CreateNewCategory();
//                 await tabCategory.confirmToCreateCategory();
//                 await expect(page.locator("//input[@name='name']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
//                 await expect(page.locator("//input[@name='nameEN']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
//                 await OAhomepage.backHomepageAdmin();
//         });

//         await test.step("CASE : ผู้ใช้แก้ไข หมวดหมู่ ไม่สำเร็จ กรณีที่ ผู้ใช้ ไม่กรอกข้อมูล แล้วกดบันทึก", async () => {
//             const tabCategory = new TabCreategory(page);
//                 await tabCategory.goToTabCategory();
//                 await tabCategory.clickEditNameCategory();
//                 await tabCategory.editNameCategory(
//                     '',
//                     ''
//                 );
//                 await tabCategory.confirmToCreateCategory();
//                 await expect(page.locator("//input[@name='name']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
//                 await expect(page.locator("//input[@name='nameEN']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
//                 await OAhomepage.backHomepageAdmin();
//         });
//         await test.step('CASE : ผู้ใช้ไม่สามารถเพิ่ม ผู้ผลิตได้ กรณีไม่กรอกชื่อผู้ผลิตภาษาไทย และกดบันทึก', async () => {
//             const Casefailed = new Manufacturer(page);
//                 await Casefailed.gotoClickCreateManufacturer();
//                 await Casefailed.gotofillinManufacturerNameEN('TEST NAME');
//                 await Casefailed.gotosubmit();
//                 await expect(page.getByTestId('name')).toHaveText("ชื่อผู้ผลิตภาษาไทย*กรุณากรอกข้อมูล");
//                 await OAhomepage.backHomepageAdmin();
//         });

//         await test.step('CASE : ผู้ใช้ไม่สามารถเพิ่ม ผู้ผลิตได้ กรณีไม่กรอกชื่อผู้ผลิตภาษาอังกฤษ และกดบันทึก', async () => {
//             const Casefailed = new Manufacturer(page);
//                 await Casefailed.gotoClickCreateManufacturer();
//                 await Casefailed.gotofillinManufacturerNameTH('เทสชื่อร้านภาษไทย');
//                 await Casefailed.gotosubmit();
//                 await expect(page.getByTestId('nameEn')).toHaveText("ชื่อผู้ผลิตภาษาอังกฤษ*กรุณากรอกข้อมูล");
//                 await OAhomepage.backHomepageAdmin();
//         });
//         await test.step("CASE : ผู้ใช้แก้ไขข้อมูลผู้ผลิตไม่สำเร็จ กรณีไม่กรอกชื่อผู้ผลิตภาษาอังกฤษ และกดบันทึก", async () => {
//             const manufactor = new Manufacturer(page);
//                 await manufactor.gotoclickeditbutton();
//                 await manufactor.gotofillinManufacturerNameTH('');
//                 await manufactor.gotofillinManufacturerNameEN('');
//                 await manufactor.gotosubmit();
//                 await expect(page.getByTestId('name')).toHaveText("ชื่อผู้ผลิตภาษาไทย*กรุณากรอกข้อมูล");
//                 await expect(page.getByTestId('nameEn')).toHaveText("ชื่อผู้ผลิตภาษาอังกฤษ*กรุณากรอกข้อมูล");
//                 await OAhomepage.backHomepageAdmin();
//         });
//     });
// });
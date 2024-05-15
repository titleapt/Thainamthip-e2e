const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { Manufacturer } = require('../../pageObject/oa1/Manufacturer')
const { TabCreategory } = require('../../pageObject/oa1/tab-Category');
const { users } = require("../../data-test/data.json");
const { TNTBrandOA } = require("../../pageObject/oa1/brand-oa1");


test.describe("senario : Failed Case", () => {
    test.beforeEach("เข้าสู่ระบบหน้า AURA ของ role :OA ", async ({ page }) => {
        const adminLoginOA = new TNTLoginPage(page);
        await adminLoginOA.gotoLoginAdminPage();
        await adminLoginOA.loginAdminPage(
            users.adminOA1.username,
            users.adminOA1.password
        );
    });


    test('Case : ผู้ใช้ไม่สามารถ เพิ่มแบรนด์ได้ กรณีที่ ผู้ใช้ ไม่กรอกข้อมูล แล้วกดบันทึก', async ({ page }) => {
        const OAaddBrand = new TNTBrandOA(page);
        await test.step('ไปยังแท็ปแบรนด์และกดปุ่มแก้ไข', async () => {
            await OAaddBrand.Brandtap();
            await OAaddBrand.addBrandbutton();
        });
        await test.step('กดปุ่มบันทึก', async () => {
            await OAaddBrand.buttonSaveedit();
        });
        await test.step('เช็คข้อมูลแก้ไขรายละเอียดแบรนด์ที่จำเป็น', async () => {
            const CheckErrorMessage = new TNTBrandOA(page);
            await CheckErrorMessage.errormessageEditBrand_Suppliers('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageEditBrand_brandNameTH('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageEditBrand_brandNameEN('กรุณากรอกข้อมูล');
        });
    });
    test("Case : ผู้ใช้ แก้ไข แบรนด์ไม่สำเร็จ กรณีที่ ผู้ใช้ ลบข้อมูลที่กรอก แล้วกดบันทึก", async ({ page }) => {
        const OAaddBrand = new TNTBrandOA(page);
        await test.step("ไปยังแท็ปแบรนด์และกดปุ่มแก้ไข", async () => {
            await OAaddBrand.Brandtap();
            await OAaddBrand.editBrandbutton();
        });
        await test.step("แก้ไขข้อมูล", async () => {
            await OAaddBrand.fillBrandname('');
            await OAaddBrand.fillBrandnameEN('');
            await OAaddBrand.clearManufaturer();
        });
        await test.step('กดปุ่มบันทึก', async () => {
            await OAaddBrand.buttonSaveedit();
        });
        await test.step('เช็คข้อมูลแก้ไขรายละเอียดแบรนด์ที่จำเป็น', async () => {
            const CheckErrorMessage = new TNTBrandOA(page);      
            await CheckErrorMessage.errormessageEditBrand_Suppliers('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageEditBrand_brandNameTH('กรุณากรอกข้อมูล');
            await CheckErrorMessage.errormessageEditBrand_brandNameEN('กรุณากรอกข้อมูล');
        });
    });

    test('CASE : ผู้ใช้ไม่สามารถ สร้างหมวดหมู่ได้ กรณีที่ ผู้ใช้ ไม่กรอกข้อมูล แล้วกดบันทึก', async ({ page }) => {
        const tabCategory = new TabCreategory(page);
        await test.step('Step 1: กดที่คำว่าหมวดหมู่', async () => {
            await tabCategory.goToTabCategory();
        });
        await test.step('Step 2: กดเพิ่มหมวดหมู่', async () => {
            await tabCategory.CreateNewCategory();
        });
        await test.step('Step 3: กด icon ✓ เพื่อยืนยันสร้าง หมวดหมู่ระดับที่ 1', async () => {
            await tabCategory.confirmToCreateCategory();
        });
        await test.step('Step 4: ตรวจสอบว่ามีแจ้งเตือน กรุณากรอกข้อมูล', async () => {
            await expect(page.locator("//input[@name='name']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
            await expect(page.locator("//input[@name='nameEN']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
        });
    });

    test("CASE : ผู้ใช้แก้ไข หมวดหมู่ ไม่สำเร็จ กรณีที่ ผู้ใช้ ไม่กรอกข้อมูล แล้วกดบันทึก", async ({ page }) => {
        const tabCategory = new TabCreategory(page);
        await test.step("Step 1: กดที่คำว่าหมวดหมู่", async () => {
            await tabCategory.goToTabCategory();
        });
        await test.step("Step 2: กด icon ดินสอ", async () => {
            await tabCategory.clickEditNameCategory();
        });
        await test.step("Step 3: กรอกชื่อใหม่ที่ต้องการแก้ไข", async () => {
            await tabCategory.editNameCategory(
                '',
                ''
            );
        });
        await test.step('Step 3: กด icon ✓ เพื่อยืนยันสร้าง หมวดหมู่ระดับที่ 1', async () => {
            await tabCategory.confirmToCreateCategory();
        });
        await test.step('Step 4: ตรวจสอบว่ามีแจ้งเตือน กรุณากรอกข้อมูล', async () => {
            await expect(page.locator("//input[@name='name']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
            await expect(page.locator("//input[@name='nameEN']/following-sibling::div[1]")).toHaveText('กรุณากรอกข้อมูล');
        });
    });
    test('CASE : ผู้ใช้ไม่สามารถเพิ่ม ผู้ผลิตได้ กรณีไม่กรอกชื่อผู้ผลิตภาษาไทย และกดบันทึก', async ({ page }) => {
        const Casefailed = new Manufacturer(page);
        await test.step('กดเพิ่มผู้ผลิต', async () => {
            await Casefailed.gotoClickCreateManufacturer();
        });
        await test.step('กรอกชื่อผู้ผลิตภาษาอังกฤษ', async () => {
            await Casefailed.gotofillinManufacturerNameEN('TEST NAME');
        });
        await test.step('กดบันทึก และตรวจสอบ error text', async () => {
            await Casefailed.gotosubmit();
            await expect(page.getByTestId('name')).toHaveText("ชื่อผู้ผลิตภาษาไทย*กรุณากรอกข้อมูล");
        });
    });

    test('CASE : ผู้ใช้ไม่สามารถเพิ่ม ผู้ผลิตได้ กรณีไม่กรอกชื่อผู้ผลิตภาษาอังกฤษ และกดบันทึก', async ({ page }) => {
        const Casefailed = new Manufacturer(page);
        await test.step('กดเพิ่มผู้ผลิต', async () => {
            await Casefailed.gotoClickCreateManufacturer();
        });
        await test.step('กรอกชื่อผู้ผลิตภาษาไทย', async () => {
            await Casefailed.gotofillinManufacturerNameTH('เทสชื่อร้านภาษไทย');
        });
        await test.step('กดบันทึก และตรวจสอบ error text', async () => {
            await Casefailed.gotosubmit();
            await expect(page.getByTestId('nameEn')).toHaveText("ชื่อผู้ผลิตภาษาอังกฤษ*กรุณากรอกข้อมูล");
        });
    });
    test("CASE : ผู้ใช้แก้ไขข้อมูลผู้ผลิตไม่สำเร็จ กรณีไม่กรอกชื่อผู้ผลิตภาษาอังกฤษ และกดบันทึก", async ({ page }) => {
        const manufactor = new Manufacturer(page);

        await test.step("เลือกรายการที่ต้องการแก้ไข", async () => {
            await manufactor.gotoclickeditbutton();
        });
        await test.step("แก้ไขชื่อผู้ผลิตภาษาไทย", async () => {
            await manufactor.gotofillinManufacturerNameTH('');
        });
        await test.step("แก้ไขชื่อผู้ผลิตภาษาอังกฤษ", async () => {
            await manufactor.gotofillinManufacturerNameEN('');
        });

        await test.step('กดบันทึก และตรวจสอบ error text', async () => {
            await manufactor.gotosubmit();
            await expect(page.getByTestId('name')).toHaveText("ชื่อผู้ผลิตภาษาไทย*กรุณากรอกข้อมูล");
            await expect(page.getByTestId('nameEn')).toHaveText("ชื่อผู้ผลิตภาษาอังกฤษ*กรุณากรอกข้อมูล");
        });
    });

    //ติดบัค
    // test('Test case : กรณีลบหมวดหมู่ ไม่สำเร็จ เพราะยังมีสินค้าอยู่ในหมวดหมู่นั้น ', async ({ page }) => {
    //     const tabCategory = new TabCreategory(page);
    //     await test.step('Step 1: กดที่คำว่าหมวดหมู่', async () => {
    //         await tabCategory.goToTabCategory();
    //     });
    //     await test.step('Step 2: ขยายจากระดับ 1 ไประดับ 2', async () => {
    //         await tabCategory.expand2();
    //     });
    //     await test.step('Step 3: ขยายจากระดับ 2 ไประดับ 3', async () => {
    //         await tabCategory.expand3();
    //     });
    //     await test.step('Step 4: กดลบจากระดับที่ 3', async () => {
    //         await tabCategory.deleteCategorylv3();
    //     });
    // });






});
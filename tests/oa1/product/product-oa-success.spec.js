const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
const { TabCreategory } = require("../../../pageObject/oa1/tab-category");
const { Manufacturer } = require("../../../pageObject/oa1/Manufacturer");
const { users } = require("../../../data-test/data.json");
const { TNTBrandOA } = require("../../../pageObject/oa1/brand-oa1");
const { CreateProduct } = require("../../../pageObject/oa1/create-products");
const { LoginPageAura } = require("../../../pageObject/allCase/aura-web");
const { GenCatagory } = require("../../../pageObject/oa1/gen-catagory")
const { GenBrand } = require("../../../pageObject/oa1/gen-brand")

test.describe("senario : Success Case", () => {
    test.beforeEach("เข้าสู่ระบบหน้า AURA ของ role :OA ", async ({ page }) => {
        const adminLoginOA = new TNTLoginPage(page);
        await adminLoginOA.gotoLoginAdminPage();
        await adminLoginOA.loginAdminPage(
            users.adminOA1.username,
            users.adminOA1.password
        );
    });
    test('product OA success case', async ({ page }) => {

        await console.log("Run Product-OA-success +1")

        const genNameCatagory = new GenCatagory(page);
        const genNumberTH1 = await genNameCatagory.randomNumberCat(3);
        const genNumberTH2 = await genNameCatagory.randomNumberCat(3);
        const genNumberTH3 = await genNameCatagory.randomNumberCat(3);
        const categoryName = {
            category_1_TH: "หมวดหมู่ที่" + genNumberTH1 + "-อัตโนมัติ",
            category_1_EN: "Catagory" + genNumberTH1 + "-automate",
            category_2_TH: "หมวดหมู่ที่" + genNumberTH2 + "-อัตโนมัติ",
            category_2_EN: "Catagory" + genNumberTH2 + "-automate",
            category_3_TH: "หมวดหมู่ที่" + genNumberTH3 + "-อัตโนมัติ",
            category_3_EN: "Catagory" + genNumberTH3 + "-automate",
        };

        const genBrandNumber = new GenBrand(page);
        const genBrandNumberTH = await genBrandNumber.randomBrandNumber(3);
        const brandCreating = {
            BrandnameTH: "แบรนด์ที่ :" + genBrandNumberTH,
            BrandnameEN: "ฺBrand [automate]" + genBrandNumberTH,
        };

        const createProduct = new CreateProduct(page);
        const EBAN = await createProduct.randomEBAN(13);
        const productCreating = {
            nameTH: "[ออโตเมด] สินค้า",
            nameEN: "[automate] Product X",
            nameTHForEdit: "ทดสอบ",
            nameENForEdit: "test",
        };

        const Addpage = new Manufacturer(page);
        const manuaNum = await Addpage.randomManNumber(3);
        const manufac_1 = {
            manufacturernameTH: "ไทยน้ำทิพย์: " + manuaNum,
            manufacturernameEN: "thaiNumThip[automate]: " + manuaNum,
        };


        await test.step("CASE : สร้างหมวดหมู่ ถึงระดับ 3 สำเร็จ", async () => {
            const tabCategory = new TabCreategory(page);
            await tabCategory.goToTabCategory();
            await tabCategory.CreateNewCategory();
            await tabCategory.fillInLastElement(
                categoryName.category_1_TH,
                categoryName.category_1_EN
            );
            await tabCategory.confirmToCreateCategory();
            await tabCategory.expandCategoryLV2();
            await tabCategory.addCategoryLV2();
            await tabCategory.fillInNameLastElementLV2(
                categoryName.category_2_TH,
                categoryName.category_2_EN
            );
            await tabCategory.confirmToCreateCategoryLV2();
            await tabCategory.expandCategoryLV3();
            await tabCategory.addCategoryLV3();
            await tabCategory.fillInNameLastElementLV3(
                categoryName.category_3_TH,
                categoryName.category_3_EN
            );
            await tabCategory.confirmToCreateCategoryLV3();
            await page.locator("div").filter({ hasText: /^สินค้า$/ }).click();

        });
        await test.step("CASE : กรณีเพิ่มข้อมูลผู้ผลิต สำเร็จ", async () => {
            await Addpage.gotoManufacturer();
            await Addpage.gotoClickCreateManufacturer();
            await Addpage.gotofillinManufacturerNameTH(manufac_1.manufacturernameTH);
            await Addpage.gotofillinManufacturerNameEN(manufac_1.manufacturernameEN);
            await Addpage.gotoUploadPicture();
            await Addpage.gotosubmit();
        });

        await test.step("CASE : กรณี เพิ่มแบรนด์ได้สำเร็จ", async () => {
            const OAaddBrand = new TNTBrandOA(page);

            await OAaddBrand.Brandtap();
            await OAaddBrand.addBrandbutton();

            await OAaddBrand.fillBrandname(brandCreating.BrandnameTH);
            await OAaddBrand.fillBrandnameEN(brandCreating.BrandnameEN);
            await OAaddBrand.selectManufaturer(manufac_1.manufacturernameTH);
            await OAaddBrand.brandLogo();
            await OAaddBrand.buttonSaveedit();
            await page.waitForTimeout(500);
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await OAaddBrand.Brandtap();
        });
        await test.step("CASE : กรณีเพิ่ม สินค้า สำเร็จ", async () => {
            const createProduct = new CreateProduct(page);

            await createProduct.pressTabProduct();
            await createProduct.pressButtonCreateProduct();
            await createProduct.fillInNameProductTH(productCreating.nameTH);
            await createProduct.fillInNameProductEN(productCreating.nameEN);

            await createProduct.fillInNumberEAN(EBAN);
            await createProduct.chooseBrand(brandCreating.BrandnameTH);
            await createProduct.selectImg();
            await page.waitForTimeout(3000);
            await page.getByPlaceholder('คำอธิบายภาษาไทย (ไม่บังคับ)').fill('ทดสอบ คำอธิบายภาษาไทย');
            await page.getByPlaceholder('คำอธิบายภาษาอังกฤษ (ไม่บังคับ)').fill('description eng');
            await createProduct.chooseCategory(
                categoryName.category_1_TH,
                categoryName.category_2_TH,
                categoryName.category_3_TH
            );
            await createProduct.pressButtonSumbit();
            await createProduct.CheckEBANFirstRow(EBAN);
        });
        const manuEditing = {
            NameTH: "ผู้ผลิต แก้ไข" + manuaNum,
            NameEN: "[automate] manufavEdit :" + manuaNum,
        };

        await test.step("CASE : กรณีแก้ไขข้อมูลผู้ผลิต", async () => {
            const manufactor = new Manufacturer(page);
            await manufactor.gotoManufacturer();
            await manufactor.gotoclickeditbutton();
            await manufactor.gotofillinManufacturerNameTH(manuEditing.NameTH);
            await manufactor.gotofillinManufacturerNameEN(manuEditing.NameEN);
            await manufactor.gotosubmit();
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
        });
        const brandEditing = {
            brandnameTH: "แบรนด์ แก้ไข:" + genBrandNumberTH,
            brandnameEN: "Brand edit" + genBrandNumberTH,
        };
        await test.step("CASE : กรณีแก้ไขข้อมูล แบรนด์", async () => {
            const OAaddBrand = new TNTBrandOA(page);
            await OAaddBrand.Brandtap();
            await OAaddBrand.editBrandbutton();
            await OAaddBrand.fillBrandname(brandEditing.brandnameTH);
            await OAaddBrand.fillBrandnameEN(brandEditing.brandnameEN);
            await OAaddBrand.selectManufaturer(manuEditing.NameTH);
            await OAaddBrand.editbrandLogo();
            await OAaddBrand.buttonSaveedit();
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
        });

        const categoryEditiing = {
            nameTH: "น้ำดื่ม" + genNumberTH1,
            nameEN: "Drink" + genNumberTH1,
        };
        await test.step("CASE : กรณีแก้ไขข้อมูล หมวดหมู่", async () => {
            const tabCategory = new TabCreategory(page);
            await tabCategory.goToTabCategory();
            await tabCategory.clickEditNameCategory();
            await tabCategory.editNameCategory(
                categoryEditiing.nameTH,
                categoryEditiing.nameEN
            );
            await tabCategory.confirmToCreateCategory();
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await tabCategory.goToTabCategory();
        });
        const productEditing = {
            nameTHForEdit: "[ออโตเมด] สินค้าแก้ไข",
            nameENForEdit: "product edit :",
        };
        await test.step("CASE : กรณีแก้ไขข้อมูล สินค้า แทปเปิดการใช้งาน ", async () => {
            const createProduct = new CreateProduct(page);
            await createProduct.pressTabProduct();
            await createProduct.chooseProduct();
            await createProduct.fillInNameProductTH(productEditing.nameTHForEdit);
            await createProduct.fillInNameProductEN(productEditing.nameENForEdit);
            await createProduct.pressButtonSumbit();
        });
        await test.step("CASE : กรณี ลบสินค้า สำเร็จ", async () => {
            const createProduct = new CreateProduct(page);
            await createProduct.pressTabProduct();
            await createProduct.deleteProductByEAN(EBAN);
        });
        await test.step("CASE : กรณี ลบแบรนด์ ได้สำเร็จ", async () => {
            const OAaddBrand = new TNTBrandOA(page);
            await OAaddBrand.Brandtap();
            await OAaddBrand.deleteBrandByName(brandEditing.brandnameTH);
        });
        await test.step("CASE : กรณีลบผู้ผลิต ออกสำเร็จ", async () => {
            const Deletepage = new Manufacturer(page);
            await Deletepage.gotoManufacturer();
            await Deletepage.deleteManByName(manuEditing.NameTH)
        });

        await test.step("CASE : ลบหมวดหมู่ ที่มี 3 ระดับ", async () => {
            const tabCategory = new TabCreategory(page);
            await page.reload();
            await tabCategory.goToTabCategory();
            await tabCategory.deleteCatByName(categoryName.category_1_TH)
        });
    });
});
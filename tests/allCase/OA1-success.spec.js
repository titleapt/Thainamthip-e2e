const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
const { TabCreategory } = require("../../pageObject/oa1/tab-Category");
const { Manufacturer } = require("../../pageObject/oa1/Manufacturer");
const { users } = require("../../data-test/data.json");
const { TNTBrandOA } = require("../../pageObject/oa1/brand-oa1");
const { CreateProduct } = require("../../pageObject/oa1/create-products");
// const { TabCreategory } = require('../../pageObject/oa1/tab-Category');

const manufac_1 = {
    manufacturernameTH: "ทดสอบผู้ผลิต",
    manufacturernameEN: "testmaufacture",
};

const brand_1 = {
    Brandname: "แฟนต้า",
    BrandnameEN: "Fanta",
    Manufacturer: "ทดสอบผู้ผลิต",
};

const category_1 = {
    // inputNameThCategory1_1 : "อาหาร",
    // inputNameEnCategory1_1 : "Food",
    category_1_TH: "เครื่องดื่มชูกำลัง",
    category_1_EN: "Sweet drink",
    category_2_TH: "ไม่มีน้ำตาล",
    category_2_EN: "no suger",
    category_3_TH: "น้ำตาลต่ำ",
    category_3_EN: "suger less",
    category_4_TH: "มีน้ำตาล",
    category_4_EN: "Sugar",
    category_5_TH: "ไม่มีสารเคมี",
    category_5_EN: "No chemistry",
};

const product_1 = {
    nameTH: "ทดสอบ1",
    nameEN: "testtest",
    numberEAN: "65432123432134",
    numberEANIsFailed: "65432",
    nameTHForEdit: "ทดสอบ",
    nameENForEdit: "test",
};

test.describe("senario : Success Case", () => {
    test.beforeEach("เข้าสู่ระบบหน้า AURA ของ role :OA ", async ({ page }) => {
        const adminLoginOA = new TNTLoginPage(page);
        await adminLoginOA.gotoLoginAdminPage();
        await adminLoginOA.loginAdminPage(
            users.adminOA1.username,
            users.adminOA1.password
        );
        // await expect(page.getByTestId('tittle-manufacturer')).toHaveText('ผู้ผลิต');
    });
        test("CASE : สร้างหมวดหมู่ ถึงระดับ 3 สำเร็จ", async ({ page }) => {
        const tabCategory = new TabCreategory(page);
        await test.step("Step 1: กดที่คำว่าหมวดหมู่", async () => {
            await tabCategory.goToTabCategory();
        });
        await test.step("Step 2: กดเพิ่มหมวดหมู่", async () => {
            await tabCategory.CreateNewCategory();
        });
        await test.step("Step 3: กรอกชื่อหมวดหมู่ภาษาไทย + Eng ระดับที่1", async () => {
            await tabCategory.fillInLastElement(
                category_1.category_1_TH,
                category_1.category_1_EN
            );
        });
        await test.step("Step 4: กด icon ✓ เพื่อยืนยันสร้าง หมวดหมู่ระดับที่ 1", async () => {
            await tabCategory.confirmToCreateCategory();
        });
        await test.step("Step 5: กดขยายหมวดหมู่", async () => {
            await tabCategory.expandCategoryLV2();
        });
        await test.step("Step 6: กดเพิ่มหมวดหมู่ระดับที่ 2", async () => {
            await tabCategory.addCategoryLV2();
        });
        await test.step("Step 7: กรอกชื่อหมวดหมู่ภาษาไทย+อังกฤษ ระดับที่ 2", async () => {
            await tabCategory.fillInNameLastElementLV2(
                category_1.category_3_TH,
                category_1.category_3_EN
            );
        });
        await test.step("Step 8: กด icon ✓ เพื่อยืนยันสร้าง หมวดหมู่ระดับที่ 2", async () => {
            await tabCategory.confirmToCreateCategoryLV2();
        });
        await test.step("Step 9: กดขยายหมวดหมู่ที่เพิ่งสร้าง lv3", async () => {
            await tabCategory.expandCategoryLV3();
        });
        await test.step("Step 10: กดเพิ่มหมวดหมู่ระดับที่ 3", async () => {
            await tabCategory.addCategoryLV3();
        });
        await test.step("Step 11: กรอกชื่อหมวดหมู่ภาษาไทย+อังกฤษ ระดับที่ 3", async () => {
            await tabCategory.fillInNameLastElementLV3(
                category_1.category_5_TH,
                category_1.category_5_EN
            );
        });
        await test.step("Step 12: กด icon ✓ เพื่อยืนยันสร้าง หมวดหมู่ระดับที่ 3", async () => {
            await tabCategory.confirmToCreateCategoryLV3();
        });
        await test.step("Step 13: กลับไปที่หน้าแรก", async () => {
            await page.locator("div").filter({ hasText: /^สินค้า$/ }).click();
        });
        
    });
    test("CASE : กรณี เพิ่มแบรนด์ได้สำเร็จ", async ({ page }) => {
        const OAaddBrand = new TNTBrandOA(page);

        await test.step("ไปยังแท็ปแบรนด์และกดปุ่มเพิ่มแบรนด์", async () => {
            await OAaddBrand.Brandtap();
            await OAaddBrand.addBrandbutton();
        });
        await test.step("เพิ่มข้อมูลแบรนด์", async () => {
            await OAaddBrand.fillBrandname(brand_1.Brandname);
            await OAaddBrand.fillBrandnameEN(brand_1.BrandnameEN);
            await OAaddBrand.selectManufaturer('ไทยน้ำทิพย์');
            await OAaddBrand.brandLogo();
        });
        await test.step("กดปุ่มบันทึก", async () => {
            await OAaddBrand.buttonSaveedit();
        });
        await test.step("ตรวจสอบข้อมูลที่เพิ่มไป", async () => {
            await page.waitForTimeout(500);
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await OAaddBrand.Brandtap();
            // await expect(page.getByRole('cell', { name: brand_1.Brandname })).toBeVisible();
        });
    });
    test("CASE : กรณีเพิ่มข้อมูลผู้ผลิต สำเร็จ", async ({ page }) => {
        const Addpage = new Manufacturer(page);

        await test.step("กดแทป ผู้ผลิต", async () => {
            await Addpage.gotoManufacturer();
        });
        await test.step("กดปุ่มเพิ่มผู้ผลิต", async () => {
            await Addpage.gotoClickCreateManufacturer();
        });
        await test.step("กรอกชื่อผู้ผลิตภาษาไทย", async () => {
            await Addpage.gotofillinManufacturerNameTH(manufac_1.manufacturernameTH);
        });
        await test.step("กรอกชื่อผู้ผลิตภาษาอังกฤษ", async () => {
            await Addpage.gotofillinManufacturerNameEN(manufac_1.manufacturernameEN);
        });
        await test.step("เพิ่มรูปโลโก้ผู้ผลิต", async () => {
            await Addpage.gotoUploadPicture();
        });
        await test.step("กดปุ่มบันทึก", async () => {
            await Addpage.gotosubmit();
        });
        await test.step("กลับไปที่หน้าแรก", async () => {
            await page.waitForTimeout(1000);
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
        });
        // await test.step("ตรวจสอบข้อมูลที่เพิ่มไป", async () => {
        //     await expect(page.getByRole('cell', { name: manufac_1.manufacturernameTH })).toBeVisible();
        // });
    });

 
    test("CASE : กรณีเพิ่ม สินค้า สำเร็จ", async ({ page }) => {
        const createProduct = new CreateProduct(page);
        await test.step("กรอกข้อมูลเพิ่มสินค้า", async () => {
            await createProduct.pressTabProduct();
            await createProduct.pressButtonCreateProduct();
            await createProduct.fillInNameProductTH(product_1.nameTH);
            await createProduct.fillInNameProductEN(product_1.nameEN);
            await createProduct.fillInNumberEAN(product_1.numberEAN);
            await createProduct.chooseBrand("มินิทเมด");
            await createProduct.selectImg();
            await page.waitForTimeout(3000);
            await createProduct.chooseCategory(
                category_1.category_1_TH,
                category_1.category_3_TH,
                category_1.category_5_TH
            );
            //   await setTimeout(500);
            await createProduct.pressButtonSumbit();
        });
        await test.step("กลับไปที่หน้าแรก", async () => {
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await createProduct.pressTabProduct();
        });
        // await test.step("ตรวจสอบข้อมูลที่เพิ่มไป", async () => {
        //     await expect(await page.getByRole('cell', { name: product_1.nameTH })).toBeVisible();
        // });
    });

    // CASE : Edit
    const edit_data1 = {
        Brandname: "เทสเตอร์ แบรนด์",
        BrandnameEN: "tester brand",
        Manufacturer: "	ไทยน้ำทิพย์",
    };
    test("CASE : กรณีแก้ไขข้อมูล แบรนด์", async ({ page }) => {
        const OAaddBrand = new TNTBrandOA(page);
        await test.step("ไปยังแท็ปแบรนด์และกดปุ่มแก้ไข", async () => {
            await OAaddBrand.Brandtap();
            await OAaddBrand.editBrandbutton();
        });
        await test.step("แก้ไขข้อมูล", async () => {
            await OAaddBrand.fillBrandname(edit_data1.Brandname);
            await OAaddBrand.fillBrandnameEN(edit_data1.BrandnameEN);
            await OAaddBrand.selectManufaturer(edit_data1.Manufacturer);
            await OAaddBrand.editbrandLogo();
        });
        await test.step("กดปุ่มบันทึก", async () => {
            await OAaddBrand.buttonSaveedit();
        });
        await test.step("กลับไปที่หน้าแรก", async () => {
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await OAaddBrand.Brandtap();
        });
        // await test.step("ตรวจสอบข้อมูลที่เพิ่มไป", async () => {
        //     await expect(page.getByRole('cell', { name: edit_data1.Brandname })).toBeVisible();
        // });
    });
    const edit_man = {
        NameTH: "ทดสอบทดสอบ",
        NameEN: "TestByTest",
    };

    test("CASE : กรณีแก้ไขข้อมูลผู้ผลิต", async ({ page }) => {
        const manufactor = new Manufacturer(page);

        await test.step("เลือกรายการที่ต้องการแก้ไข", async () => {
            await manufactor.gotoclickeditbutton();
        });
        await test.step("แก้ไขชื่อผู้ผลิตภาษาไทย", async () => {
            await manufactor.gotofillinManufacturerNameTH(edit_man.NameTH);
        });
        await test.step("แก้ไขชื่อผู้ผลิตภาษาอังกฤษ", async () => {
            await manufactor.gotofillinManufacturerNameEN(edit_man.NameEN);
        });

        await test.step("กดบันทีก", async () => {
            await manufactor.gotosubmit();
        });
        await test.step("กลับไปที่หน้าแรก", async () => {
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
        });
        // await test.step("ตรวจสอบข้อมูลที่เพิ่มไป", async () => {
        //     await expect(page.getByRole('cell', { name: edit_man.NameTH })).toBeVisible();
        // });
    });

    const edit_data2 = {
        nameCategotyTH: "น้ำเปล่า",
        nameCategoryEN: "Water",
    };
    test("CASE : กรณีแก้ไขข้อมูล หมวดหมู่", async ({ page }) => {
        const tabCategory = new TabCreategory(page);
        await test.step("Step 1: กดที่คำว่าหมวดหมู่", async () => {
            await tabCategory.goToTabCategory();
        });
        await test.step("Step 2: กด icon ดินสอ", async () => {
            await tabCategory.clickEditNameCategory();
        });
        await test.step("Step 3: กรอกชื่อใหม่ที่ต้องการแก้ไข", async () => {
            await tabCategory.editNameCategory(
                edit_data2.nameCategotyTH,
                edit_data2.nameCategoryEN
            );
        });
        await test.step("Step 4: กด icon ✓ เพื่อยืนยัน", async () => {
            await tabCategory.confirmToCreateCategory();
        });
        await test.step("กลับไปที่หน้าแรก", async () => {
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await tabCategory.goToTabCategory();
        });
        
    });
    const edit_data3 = {
        numberEAN: "65432123432134",
        nameTHForEdit: "ทดสอบแก้ไข",
        nameENForEdit: "test_Edit",
    };
    test("CASE : กรณีแก้ไขข้อมูล สินค้า แทปเปิดการใช้งาน ", async ({ page }) => {
        const createProduct = new CreateProduct(page);
        await test.step("เลือกสินค้าที่ต้องการแก้ไขข้อมูล", async () => {
            await createProduct.pressTabProduct();
            await createProduct.chooseProduct();
        });

        await test.step("แก้ไขข้อมูลสินค้า", async () => {
            await createProduct.fillInNameProductTH(edit_data3.nameTHForEdit);
            await createProduct.fillInNameProductEN(edit_data3.nameENForEdit);
            await createProduct.fillInNumberEAN(edit_data3.numberEAN);
            await createProduct.pressButtonSumbit();
        });
        await test.step("กลับไปที่หน้าแรก", async () => {
            await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
            await createProduct.pressTabProduct();
        });
        // await test.step("ตรวจสอบข้อมูลที่เพิ่มไป", async () => {
        //     await expect(page.getByRole('cell', { name: edit_data3.nameTHForEdit })).toBeVisible();
        // });
    });

    test("CASE : กรณี ลบแบรนด์ ( row ที่ 1 ) ได้สำเร็จ", async ({ page }) => {
        const OAaddBrand = new TNTBrandOA(page);

        await test.step("ไปยังแท็ปแบรนด์และกดปุ่มแก้ไข", async () => {
            await OAaddBrand.Brandtap();
            await OAaddBrand.editBrandbutton();
        });
        await test.step("กดปุ่มลบ", async () => {
            await OAaddBrand.buttonDeleteBrand();
        });
        await test.step("กดปุ่มลบบน modal ยืนยันการลบแบรนด์", async () => {
            await OAaddBrand.buttonConfirmDeleteBrand();
        });
    });

    const delete_data = {
        nameThCategory1: "ของใช้ในครัว",
        nameEnCategory1: "kitchen items",
    };
    test("CASE : สร้างหมวดหมู่และลบหมวดหมู่ ( row ที่ 1 ) สำเร็จ", async ({
        page,
    }) => {
        const tabCategory = new TabCreategory(page);
        await test.step("Step 1: กดที่คำว่าหมวดหมู่", async () => {
            await tabCategory.goToTabCategory();
        });
        await test.step("Step 2: กดเพิ่มหมวดหมู่", async () => {
            await tabCategory.CreateNewCategory();
        });
        await test.step("Step 3: กรอกชื่อหมวดหมู่ภาษาไทย + Eng ระดับที่1", async () => {
            await tabCategory.fillInLastElement(
                delete_data.nameThCategory1,
                delete_data.nameEnCategory1
            );
        });
        await test.step("Step 4: กด icon ✓ เพื่อยืนยันสร้าง หมวดหมู่ระดับที่ 1", async () => {
            await tabCategory.confirmToCreateCategory();
        });
        await test.step("Step 5: กด icon ถังขยะ", async () => {
            await tabCategory.deleteLastCategory();
        });
        await test.step("Step 6: กดปุ่ม ยืนยัน", async () => {
            await tabCategory.pressConfirmDelete();
        });
    });

    test("CASE : กรณี ลบสินค้า ( row ที่ 1 ) สำเร็จ", async ({ page }) => {
        const createProduct = new CreateProduct(page);

        await test.step("เลือกสินค้าที่ต้องการแก้ไขข้อมูล", async () => {
            await createProduct.pressTabProduct();
            await createProduct.chooseProduct();
        });

        await test.step("ลบข้อมูลสินค้า", async () => {
            await createProduct.deleteProduct();
        });
    });

    test("CASE : กรณีลบผู้ผลิต ( row ที่ 1 ) ออกสำเร็จ", async ({ page }) => {
        const Deletepage = new Manufacturer(page);

        await test.step("กดปุ่มแก้ไข", async () => {
            await Deletepage.gotoclickeditbutton();
        });

        await test.step("กดปุ่มลบ", async () => {
            await Deletepage.gotoclickdeletebutton();
        });

        await test.step("กดยืนยัน", async () => {
            await Deletepage.gotoapporvedelete();
        });
    });
});

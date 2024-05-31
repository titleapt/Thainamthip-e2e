// const { test, expect } = require("@playwright/test");
// const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
// const { TabCreategory } = require("../../../pageObject/oa1/tab-category");
// const { Manufacturer } = require("../../../pageObject/oa1/Manufacturer");
// const { users } = require("../../../data-test/data.json");
// const { TNTBrandOA } = require("../../../pageObject/oa1/brand-oa1");
// const { CreateProduct } = require("../../../pageObject/oa1/create-products");
// const { LoginPageAura } = require("../../../pageObject/allCase/aura-web");
// const { GenCatagory } = require("../../../pageObject/oa1/gen-catagory")
// const { GenBrand } = require("../../../pageObject/oa1/gen-brand")

// const manufac_1 = {
//     manufacturernameTH: "ไทยน้ำทิพย์",
//     manufacturernameEN: "thaiNumThip[automate]",
// };

// const brand_1 = {
//     BrandnameTH: "แฟนต้า-e2e",
//     BrandnameEN: "Fanta [automate]",
//     Manufacturer: "ทดสอบผู้ผลิต",
// };

// const category_1 = {
//     category_1_TH: "เครื่องดื่มชูกำลัง-automated",
//     category_1_EN: "Energy drink-automated",
//     category_2_TH: "ไม่มีน้ำตาล-automated",
//     category_2_EN: "no suger-automated",
//     category_3_TH: "น้ำตาลต่ำ-automated",
//     category_3_EN: "suger less-automated",
//     category_4_TH: "มีน้ำตาล-automated",
//     category_4_EN: "Sugar-automated",
//     category_5_TH: "ไม่มีสารเคมี-automated",
//     category_5_EN: "No chemistry-automated",
// };

// const product_1 = {
//     nameTH: "นิวเนม",
//     nameEN: "[automate] newname",
//     numberEAN: "65432123432134",
//     numberEANIsFailed: "65432",
//     nameTHForEdit: "ทดสอบ",
//     nameENForEdit: "test",
// };

// test.describe("senario : Success Case", () => {
//     test.beforeEach("เข้าสู่ระบบหน้า AURA ของ role :OA ", async ({ page }) => {
//         const adminLoginOA = new TNTLoginPage(page);
//         await adminLoginOA.gotoLoginAdminPage();
//         await adminLoginOA.loginAdminPage(
//             users.adminOA1.username,
//             users.adminOA1.password
//         );
//     });
//     test('product OA success case', async ({ page }) => {
//         const genNameCatagory = new GenCatagory(page);
//         const genNumberTH1 = await genNameCatagory.randomNumberTH(3);
//         const genNumberTH2 = await genNameCatagory.randomNumberTH(3);
//         const genNumberTH3 = await genNameCatagory.randomNumberTH(3);

//         const genNumberEN1 = await genNameCatagory.randomNumberEN(3);
//         const genNumberEN2 = await genNameCatagory.randomNumberEN(3);
//         const genNumberEN3 = await genNameCatagory.randomNumberEN(3);

//         const genBrandNumber = new GenBrand(page);
//         const genBrandNumberTH = await genBrandNumber.randomBrandNumberTH(3);
//         const genBrandNumberEN = await genBrandNumber.randomBrandNumberEN(3);

//         await test.step("CASE : สร้างหมวดหมู่ ถึงระดับ 3 สำเร็จ", async () => {
//             const tabCategory = new TabCreategory(page);
//             await tabCategory.goToTabCategory();
//             await tabCategory.CreateNewCategory();
//             await tabCategory.fillInLastElement(
//                 genNumberTH1,
//                 genNumberEN1
//             );

//             await tabCategory.confirmToCreateCategory();
//             await tabCategory.expandCategoryLV2();
//             await tabCategory.addCategoryLV2();
//             await tabCategory.fillInNameLastElementLV2(
//                 genNumberTH2,
//                 genNumberEN2
//             );
//             await tabCategory.confirmToCreateCategoryLV2();
//             await tabCategory.expandCategoryLV3();
//             await tabCategory.addCategoryLV3();
//             await tabCategory.fillInNameLastElementLV3(
//                 genNumberTH3,
//                 genNumberEN3
//             );
//             await tabCategory.confirmToCreateCategoryLV3();
//             await page.locator("div").filter({ hasText: /^สินค้า$/ }).click();

//         });
//         await test.step("CASE : กรณีเพิ่มข้อมูลผู้ผลิต สำเร็จ", async () => {
//             const Addpage = new Manufacturer(page);

//             await Addpage.gotoManufacturer();
//             await Addpage.gotoClickCreateManufacturer();
//             await Addpage.gotofillinManufacturerNameTH(manufac_1.manufacturernameTH);
//             await Addpage.gotofillinManufacturerNameEN(manufac_1.manufacturernameEN);
//             await Addpage.gotoUploadPicture();
//             await Addpage.gotosubmit();
//         });

//         await test.step("CASE : กรณี เพิ่มแบรนด์ได้สำเร็จ", async () => {
//             const OAaddBrand = new TNTBrandOA(page);

//             await OAaddBrand.Brandtap();
//             await OAaddBrand.addBrandbutton();

//             await OAaddBrand.fillBrandname(genBrandNumberTH);
//             await OAaddBrand.fillBrandnameEN(genBrandNumberEN);
//             await OAaddBrand.selectManufaturer(manufac_1.manufacturernameTH);
//             await OAaddBrand.brandLogo();
//             await OAaddBrand.buttonSaveedit();
//             await page.waitForTimeout(500);
//             await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
//             await OAaddBrand.Brandtap();
//         });


//         await test.step("CASE : กรณีเพิ่ม สินค้า สำเร็จ", async () => {
//             const createProduct = new CreateProduct(page);

//             await createProduct.pressTabProduct();
//             await createProduct.pressButtonCreateProduct();
//             await createProduct.fillInNameProductTH(product_1.nameTH);
//             await createProduct.fillInNameProductEN(product_1.nameEN);
//             const EBAN = await createProduct.randomEBAN(13);
//             await createProduct.fillInNumberEAN(EBAN);
//             await createProduct.chooseBrand(genBrandNumberTH);
//             await createProduct.selectImg();
//             await page.waitForTimeout(3000);
//             await page.getByPlaceholder('คำอธิบายภาษาไทย (ไม่บังคับ)').fill('ทดสอบ คำอธิบายภาษาไทย');
//             await page.getByPlaceholder('คำอธิบายภาษาอังกฤษ (ไม่บังคับ)').fill('description eng');
//             await createProduct.chooseCategory(
//                 genNumberTH1,
//                 genNumberTH2,
//                 genNumberTH3
//             );
//             await createProduct.pressButtonSumbit();
//             await createProduct.CheckEBANFirstRow(EBAN);
//         });


//         const edit_data1 = {
//             Brandname: "แฟนต้า-automated",
//             BrandnameEN: "[atomate] fantaa",
//             Manufacturer: "ไทยน้ำทิพย์",
//         };
//         await test.step("CASE : กรณีแก้ไขข้อมูล แบรนด์", async () => {
//             const OAaddBrand = new TNTBrandOA(page);
//             await OAaddBrand.Brandtap();
//             await OAaddBrand.editBrandbutton();
//             await OAaddBrand.fillBrandname(edit_data1.Brandname);
//             await OAaddBrand.fillBrandnameEN(edit_data1.BrandnameEN);
//             await OAaddBrand.selectManufaturer(edit_data1.Manufacturer);
//             await OAaddBrand.editbrandLogo();
//             await OAaddBrand.buttonSaveedit();
//             await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
//             await OAaddBrand.Brandtap();
//         });
//         const edit_man = {
//             NameTH: "ผู้ผลิตแก้ไข",
//             NameEN: "[automate] manua",
//         };

//         await test.step("CASE : กรณีแก้ไขข้อมูลผู้ผลิต", async () => {
//             const manufactor = new Manufacturer(page);
//             await manufactor.gotoManufacturer();
//             await manufactor.gotoclickeditbutton();
//             await manufactor.gotofillinManufacturerNameTH(edit_man.NameTH);
//             await manufactor.gotofillinManufacturerNameEN(edit_man.NameEN);
//             await manufactor.gotosubmit();
//             await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
//         });

//         const edit_data2 = {
//             nameCategotyTH: "น้ำดื่ม",
//             nameCategoryEN: "Drinks",
//         };
//         await test.step("CASE : กรณีแก้ไขข้อมูล หมวดหมู่", async () => {
//             const tabCategory = new TabCreategory(page);
//             await tabCategory.goToTabCategory();
//             await tabCategory.clickEditNameCategory();
//             await tabCategory.editNameCategory(
//                 edit_data2.nameCategotyTH,
//                 edit_data2.nameCategoryEN
//             );
//             await tabCategory.confirmToCreateCategory();
//             await page.locator('div').filter({ hasText: /^สินค้า$/ }).click();
//             await tabCategory.goToTabCategory();
//         });
//         const edit_data3 = {
//             nameTHForEdit: "น้ำแร่",
//             nameENForEdit: "water",
//         };
//         await test.step("CASE : กรณีแก้ไขข้อมูล สินค้า แทปเปิดการใช้งาน ", async () => {
//             const createProduct = new CreateProduct(page);
//             await createProduct.pressTabProduct();
//             await createProduct.chooseProduct();
//             await createProduct.fillInNameProductTH(edit_data3.nameTHForEdit);
//             await createProduct.fillInNameProductEN(edit_data3.nameENForEdit);
//             await createProduct.pressButtonSumbit();
//         });

//         // await test.step("CASE : กรณี ลบสินค้า ( row ที่ 1 ) สำเร็จ", async () => {
//         //     const createProduct = new CreateProduct(page);

//         //         await createProduct.pressTabProduct();
//         //         await createProduct.chooseProduct();
//         //         await createProduct.deleteProduct();
//         // });

//         // await test.step("CASE : กรณี ลบแบรนด์ ( row ที่ 1 ) ได้สำเร็จ", async () => {
//         //     const OAaddBrand = new TNTBrandOA(page);

//         //         await OAaddBrand.Brandtap();
//         //         await OAaddBrand.editBrandbutton();
//         //         await OAaddBrand.buttonDeleteBrand();
//         //         await OAaddBrand.buttonConfirmDeleteBrand();
//         // });

//         // const delete_data = {
//         //     nameThCategory1: "ของใช้ในครัว",
//         //     nameEnCategory1: "kitchen items",
//         // };


//         // await test.step("CASE : กรณีลบผู้ผลิต ( row ที่ 1 ) ออกสำเร็จ", async () => {
//         //     const Deletepage = new Manufacturer(page);

//         //         await Deletepage.gotoclickeditbutton();
//         //         await Deletepage.gotoclickdeletebutton();
//         //         await Deletepage.gotoapporvedelete();
//         // });

//         // await test.step("CASE : ลบหมวดหมู่ ที่มี 3 ระดับ", async () => {
//         //     const tabCategory = new TabCreategory(page);

//         //         await tabCategory.goToTabCategory();
//         //         await tabCategory.expandCategoryLV2();
//         //         await tabCategory.expandCategoryLV3();
//         //         await tabCategory.deleteCategorylv3();


//         // });
//     });
// });
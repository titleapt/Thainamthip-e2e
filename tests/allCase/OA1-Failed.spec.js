const { test, expect } = require("@playwright/test");
const { TNTLoginPage } = require("../../pageObject/tnt-login-page");

const { users } = require("../../data-test/data.json");
const { TNTBrandOA } = require("../../pageObject/oa1/brand-oa1");


const manufac_1 = {
    manufacturernameTH: "น้ำทิพย์",
    manufacturernameEN: "Namthip",
};

const brand_1 = {
    Brandname: "แฟนต้า",
    BrandnameEN: "Fanta",
    Manufacturer: "ไทยน้ำทิพย์",
};

const category_1 = {
    // inputNameThCategory1_1 : "อาหาร",
    // inputNameEnCategory1_1 : "Food",
    category_1_TH: "เครื่องดื่มชูกำลัง3",
    category_1_EN: "Sweet drink",
    category_2_TH: "มีน้ำตาล3",
    category_2_EN: "Water",
    category_3_TH: "น้ำตาลต่ำ3",
    category_3_EN: "Soft drink3",
    category_4_TH: "มีน้ำตาล3",
    category_4_EN: "Sugar3",
    category_5_TH: "ไม่มีสารเคมี3",
    category_5_EN: "No sugar3",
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


    test('กรณีผู้ใช้งานสามารถแก้ไขแบรนด์ได้สำเร็จ', async ({ page }) => {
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

   
   


    
});

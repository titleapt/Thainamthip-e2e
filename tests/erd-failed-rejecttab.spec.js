const { test, expect } = require('@playwright/test');
const { TNTLoginPage } = require('../pageObject/tnt-login-page');
const { users } = require('../data-test/data.json');
const { eRDrejectTab } = require('../pageObject/tnt-eRD-rejecttab-page');
const { CaseFailed } = require('../pageObject/tnt-reject-failed')

test.describe('แก้ไขข้อมูลร้านค้าแถบปฏิเสธ', async () => {

    test.beforeEach('เข้าสู่ระบบทุกครั้งและเลือกแถบปฏิเสธกดแก้ไขข้อมูล', async ({ page }) => {
        const AdminLogin = new TNTLoginPage(page);
        const RejectTab = new eRDrejectTab(page);

        await AdminLogin.gotoLoginAdminPage();
        await AdminLogin.loginAdminPage(users.adminERD.username, users.adminERD.password);
        await RejectTab.gotoRejectTab();
        await expect(page.getByText('ถูกปฏิเสธ')).toBeVisible();
        await RejectTab.gotoRow();
    });

    test('กรณีลบสถานะออกแล้วกดบันทึก' ,  async({ page }) => {
        const TestFailed = new CaseFailed(page);
        const RejectTab = new eRDrejectTab(page);

        await test.step('ลบสถานะออก' , async() => {
            await TestFailed.gotodeleteStatus();

        });

        await test.step('กดบันทึก' , async() => {
            await RejectTab.gotoSubmit();
            await expect(
                page.getByTestId('status').getByText('กรุณากรอกข้อมูล')
                
              ).toHaveText("กรุณากรอกข้อมูล");

        });

    });

    test('กรณีเปลี่ยนสถานะเป็นอนุมัติแต่กรอกข้อมูลผู้ลงทะเบียนRequirefiledไม่ครบ' , async({ page }) => {
        const TestFailed = new CaseFailed(page);
        const RejectTab = new eRDrejectTab(page);

        await test.step('เปลี่ยนสถานะเป็นอนุมัติ', async () => {
            await expect(page.getByTestId('status').getByRole('combobox')).toBeVisible();
            await RejectTab.gotoChangeStatus();
            await RejectTab.gotoWriteRemark();
        });

        await test.step('กรอกข้อมูลร้านค้ายกเว้นเบอร์โทรศัพท์มือถือ' , async() => {
            await TestFailed.gotofiledStoreName();
            await TestFailed.gotofiledName();
            await TestFailed.gotofiledLastName();
            await TestFailed.gotofiledTaxID();

        });

        await test.step('กดบันทึก' , async() => {
            await RejectTab.gotoSubmit();
            await expect(
                page.getByTestId('mobilePhoneNumber').getByText('กรุณากรอกข้อมูล')
                
              ).toHaveText("กรุณากรอกข้อมูล");

        });
    });

    test('กรณีไม่เลือกเหตุผลอนุมัติ' , async({ page }) => {
        const TestFailed = new CaseFailed(page);
        

        await test.step('เปลี่ยนสถานะเป็นอนมุติ' , async() => {
            await expect(page.getByTestId('status').getByRole('combobox')).toBeVisible();
            await TestFailed.gotoChangeStatus();
        });

        await test.step('กดยืนยัน' , async() => {
            await TestFailed.gotoApporved();
            await expect(
                page.getByTestId('approveCategory').getByText('กรุณากรอกข้อมูล')
                
                ).toHaveText("กรุณากรอกข้อมูล");
        });
    });

    test('กรณีเปลี่ยนสถานะแต่ไม่เลือกตำบลแล้วกดบันทึก'    , async({ page }) => {
        const TestFailed = new CaseFailed(page);
        const RejectTab = new eRDrejectTab(page);

        await test.step('เปลี่ยนสถานะเป็นอนุมัติ', async () => {
            await expect(page.getByTestId('status').getByRole('combobox')).toBeVisible();
            await RejectTab.gotoChangeStatus();
            await RejectTab.gotoWriteRemark();
        });

        await test.step('กรอกรหัสไปรษณีย์' , async() => {
            await TestFailed.gotofiledAddress();

        });

        await test.step('กดบันทึก' , async() => {
            await RejectTab.gotoSubmit();
            await expect(
                page.getByTestId('subdistrict').getByText('กรุณากรอกข้อมูล')
                
              ).toHaveText("กรุณากรอกข้อมูล");


    });
});

    test('กรณีเปลี่ยนสถานะเป็นอนุมัติแต่กรอกเลขผู้เสียภาษีไม่ครบ 13 ตัว' , async({page}) => {
        const TestFailed = new CaseFailed(page);
        const RejectTab = new eRDrejectTab(page);

        await test.step('เปลี่ยนสถานะเป็นอนุมัติ', async () => {
            await expect(page.getByTestId('status').getByRole('combobox')).toBeVisible();
            await RejectTab.gotoChangeStatus();
            await RejectTab.gotoWriteRemark();

    });

    await test.step('กรอกเลขผู้เสียภาษีแค่ 12 หลัก', async() => {
        await TestFailed.gotofiledTaxID();
     
    });

        await test.step('กดบันทึก', async() => {
            await RejectTab.gotoSubmit();
            await expect(
                page.getByText('จำนวนขั้นต่ำ 13 ตัว')
                
              ).toHaveText("จำนวนขั้นต่ำ 13 ตัว");
         
        });
});

test('กรณีเปลี่ยนสถานะเป็นอนุมัติแต่กรอกหมายเลขโทรศัพท์ไม่ครบ 10 ตัว' , async({page}) => {
    const TestFailed = new CaseFailed(page);
    const RejectTab = new eRDrejectTab(page);

    await test.step('เปลี่ยนสถานะเป็นอนุมัติ', async () => {
        await expect(page.getByTestId('status').getByRole('combobox')).toBeVisible();
        await RejectTab.gotoChangeStatus();
        await RejectTab.gotoWriteRemark();

});

await test.step('กรอกหมายเลขโทรศัพท์ 8 ตัว', async() => {
    await TestFailed.gotofiledmobilephonenumbernotcomplete();
 
});

    await test.step('กดบันทึก', async() => {
        await RejectTab.gotoSubmit();
        await expect(
            page.getByText('จำนวนขั้นต่ำ 10 ตัว')
            
          ).toHaveText("จำนวนขั้นต่ำ 10 ตัว");
     
    });
});
});








// await page.getByTestId('mobilePhoneNumber').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('customerTypeId').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('storeTypeId').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('startHours').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('startMin').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('endHours').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('endMin').getByText('กรุณากรอกข้อมูล').click();
// await page.locator('.col-md-12 > .is-invalid').click();
// await page.getByTestId('postCode').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('subdistrict').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('district').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('province').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('address').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('billingPostCode').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('billingSubdistrict').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('billingDistrict').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('billingProvince').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTestId('billingAddress').getByText('กรุณากรอกข้อมูล').click();
// await page.getByTitle('Clear all').click();
// await page.getByTestId('status').locator('span').first().click();
// await page.getByRole('option', { name: 'อนุมัติ' }).click();
// await page.getByTestId('Approved').click();
// await page.getByTestId('approveCategory').getByText('กรุณากรอกข้อมูล').click(); จำนวนขั้นต่ำ 13 ตัว จำนวนขั้นต่ำ 10 ตัว
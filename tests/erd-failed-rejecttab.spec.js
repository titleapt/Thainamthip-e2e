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

    test('กรณีกรอกข้อมูลร้านค้าRequirefiledไม่ครบ' , async() => {
        const TestFailed = new CaseFailed(page);
        const RejectTab = new eRDrejectTab(page);

        await test.step('กรอกข้อมูลร้านค้ายกเว้นเบอร์โทรศัพท์มือถือ' , async() => {
            await RejectTab.go
        });
    });
});
const { test, expect } = require("@playwright/test");
const { CouponPage } = require("../../../pageObject/oa1/coupon");
const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
const { users } = require("../../../data-test/data.json");
const { AdminPage } = require("../../../pageObject/oa1/admin-page");
const { TNTErdPage } = require("../../../pageObject/allCase/tnt-erd-page");
//case search
test.describe("ผู้ใช้ต้องการใช้งานที่แท็ปคูปอง", async () => {
    test('กรณีค้นหาที่แท็ปเปิดการใช้งาน', async ({ page }) => {
        const OACouponPage = new CouponPage(page)
        const OAAdminPage = new AdminPage(page)
        const OACheckError = new TNTErdPage(page)
        await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
            const LoginPage = new TNTLoginPage(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginAdminPage(
                users.adminOA1.username,
                users.adminOA1.password
            );
        });

        await test.step("ค้นหารหัสคูปองที่มีอยู่ในระบบ", async () => {
            await OACouponPage.gotoTabCoupon();
            await OAAdminPage.chooseTabOpen();
            await OACouponPage.fillInSearch('TestCouponOnTabOpen');
            await expect(page.getByRole('cell', { name: "TestCouponOnTabOpen" }).first()).toBeVisible();
        });
        await test.step("ค้นหารหัสคูปองที่ไม่มีอยู่ในระบบ", async () => {
            await OACouponPage.clearSearch();
            await OACouponPage.fillInSearch('TestCouponOnTabClose');
            await OACheckError.checkErrorTx("ไม่มีข้อมูล");
        });
    })

    test('กรณีค้นหาที่แท็ปปิดการใช้งาน', async ({ page }) => {
        const OACouponPage = new CouponPage(page)
        const OAAdminPage = new AdminPage(page)
        const OACheckError = new TNTErdPage(page)
        await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
            const LoginPage = new TNTLoginPage(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginAdminPage(
                users.adminOA1.username,
                users.adminOA1.password
            );
        });

        await test.step("ค้นหารหัสคูปองที่มีอยู่ในระบบ", async () => {
            await OACouponPage.gotoTabCoupon();
            await OAAdminPage.chooseTabClose();
            await OACouponPage.fillInSearch('TestCouponOnTabClose');
            await expect(page.getByRole('cell', { name: "TestCouponOnTabClose" }).first()).toBeVisible();
        });
        await test.step("ค้นหารหัสคูปองที่ไม่มีอยู่ในระบบ", async () => {
            await OACouponPage.clearSearch();
            await OACouponPage.fillInSearch('TestCouponOnTabOpen');
            await OACheckError.checkErrorTx("ไม่มีข้อมูล");
        });
    })

    test('กรณีค้นหาที่แท็ปทั้งหมด', async ({ page }) => {
        const OACouponPage = new CouponPage(page)
        const OAAdminPage = new AdminPage(page)
        const OACheckError = new TNTErdPage(page)
        await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
            const LoginPage = new TNTLoginPage(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginAdminPage(
                users.adminOA1.username,
                users.adminOA1.password
            );
        });

        await test.step("ค้นหารหัสคูปองที่มีอยู่ในระบบ", async () => {
            await OACouponPage.gotoTabCoupon();
            await OAAdminPage.chooseTabAll();
            await OACouponPage.fillInSearch('TestCouponOnTabOpen');
            await expect(page.getByRole('cell', { name: "TestCouponOnTabOpen" }).first()).toBeVisible();
            await OACouponPage.clearSearch();
            await OACouponPage.fillInSearch('TestCouponOnTabClose');
            await expect(page.getByRole('cell', { name: "TestCouponOnTabClose" }).first()).toBeVisible();
        });
        await test.step("ค้นหารหัสคูปองที่ไม่มีอยู่ในระบบ", async () => {
            await OACouponPage.clearSearch();
            await OACouponPage.fillInSearch('TestCouponOnTabAll');
            await OACheckError.checkErrorTx("ไม่มีข้อมูล");
        });
    })

    test('กรณีค้นหา 1 ครั้ง และกดที่แท็ป เปิดการใช้งาน, ปิดกำารใช้งาน, ทั้งหมด', async ({ page }) => {
        const OACouponPage = new CouponPage(page)
        const OAAdminPage = new AdminPage(page)
        const OACheckError = new TNTErdPage(page)
        await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
            const LoginPage = new TNTLoginPage(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginAdminPage(
                users.adminOA1.username,
                users.adminOA1.password
            );
        });

        await test.step("ค้นหารหัสคูปอง", async () => {
            await OACouponPage.gotoTabCoupon();
            await OACouponPage.fillInSearch('TestCouponOnTabOpen');
            await expect(page.getByRole('cell', { name: "TestCouponOnTabOpen" }).first()).toBeVisible();
            await OAAdminPage.chooseTabClose();
            await OACheckError.checkErrorTx("ไม่มีข้อมูล");
            await OAAdminPage.chooseTabAll();
            await expect(page.getByRole('cell', { name: "TestCouponOnTabOpen" }).first()).toBeVisible();
        });
    })
});
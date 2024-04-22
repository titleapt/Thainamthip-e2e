const { test} = require("@playwright/test");
const { LoginPageAura } = require("../pageObject/aura-web")
const { LoginPage } = require("../pageObject/login-role-erd");


test.describe("Role Retailer ต้องการล็อคอินเข้าเว็ป Aura", async () => {

    test("กรณีล็อคอินเข้าเว็ป Aura โดยมี password แล้ว", async ({
      page,
    }) => {
      const loginAura =  new LoginPageAura(page);
      const retailerLogin = new LoginPage(page);
  
      await test.step("ล็อคอินเข้าเว็ป Aura", async () => {
        await retailerLogin.gotoWebAura();
        await loginAura.pressButtonRetailer();
        await loginAura.inputFieldPhonenumber();
        await loginAura.pressButtonNext();
        await loginAura.inputFieldPasswordAura();
        await loginAura.pressButtonNext();
      });
    });

  });
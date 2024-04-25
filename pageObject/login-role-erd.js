exports.LoginPage = class LoginPage {
        constructor(page) {
            this.page = page;
            this.fieldUsername = page.locator('#username');
            this.fieldPassword = page.locator('#password');
            this.buttonLogIn =  page.getByRole('button', { name: 'เข้าสู่ระบบ' });
            this.selectLanguage = page.locator("#kc-current-locale-link")
            this.selectTH = page.getByRole("link", { name: "ไทย" })
        }
    
        async gotoLoginPage() {
            await this.page.goto('https://tnt-admin-dev.odd.works/auth',{ timeout: 60000 });
        }
    
        async loginRoleERD(username, password) {
            await this.fieldUsername.fill(username);
            await this.fieldPassword.fill(password);
            await this.buttonLogIn.click();
        }

        async selectLanguageTH() {
            await this.selectLanguage.click();
            await this.selectTH.click();
          }

        async gotoWebAura() {
            await this.page.goto('https://tnt-stockist-dev.odd.works/',{ timeout: 60000 });
        }
    }
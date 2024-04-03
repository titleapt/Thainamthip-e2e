exports.LoginPage = class LoginPage {
        constructor(page) {
            this.page = page;
            this.fieldUsername = page.locator('#username');
            this.fieldPassword = page.locator('#password');
            this.buttonLogIn =  page.getByRole('button', { name: 'เข้าสู่ระบบ' });
        }
    
        async gotoLoginPage() {
            await this.page.goto('https://tnt-admin-dev.odd.works/auth');
        }
    
        async loginRoleERD(username, password) {
            await this.fieldUsername.fill(username);
            await this.fieldPassword.fill(password);
            await this.buttonLogIn.click();
        }
    }
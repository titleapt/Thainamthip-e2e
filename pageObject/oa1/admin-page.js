const { GenEmail } = require("../gen-email");
exports.AdminPage = class AdminPage {
    constructor(page) {
        this.page = page;
        this.selectAdmin = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-admin-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/button[1]')
        this.tabAdmin = page.locator('label').filter({ hasText: 'แอดมิน' })
        this.createAdmin = page.getByTestId('add-admin-button')
        this.fieldName = page.getByPlaceholder('กรอกชื่อ')
        this.fieldLastName = page.getByPlaceholder('กรอกนามสกุล')
        this.fieldEmail = page.getByPlaceholder('กรอกอีเมล')
        this.fieldNumber = page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ')
        this.fieldPosition = page.getByRole('combobox')
        this.fieldPassword = page.getByPlaceholder('กรอกรหัสผ่าน')
        this.fieldConfirmPassword = page.getByPlaceholder('กรอกยืนยันรหัสผ่าน')
        this.buttonSubmit = page.getByTestId('submit-button')
        this.buttonCancelButton = page.getByTestId('cancel-button')
        this.buttonConfirmCancel = page.getByRole('button', { name: 'ยืนยัน' })
        this.tabClose = page.getByText('ปิดการใช้งาน', { exact: true })
        this.tabAll = page.getByText('ทั้งหมด', { exact: true })
        this.tabOpen = page.getByText('เปิดการใช้งาน', { exact: true })
        this.fieldSearch = page.getByTestId('search-box')

    }

    async chooseAdmin(){
        await this.selectAdmin.click();
    }
    async gotoTabAdmin(){
        await this.tabAdmin.click();
    }
    async pressCreateAdmin(){
        await this.createAdmin.click();
    }
    async fillInFirstName(firstName){
        await this.fieldName.fill(firstName);
    }
    async fillInLastName(lastName){
        await this.fieldLastName.fill(lastName);
    }
    async fillInEmail(email){
        const genEmail = new GenEmail();
        const generatedEmail = await genEmail.generateEmail(email); 
        await this.fieldEmail.fill(generatedEmail);; 
        
    }
    async fillInEmailSame(email){ 
        await this.fieldEmail.fill(email);; 
        
    }
    async fillInPhoneNumber(phoneNumber){
        await this.fieldNumber.fill(phoneNumber);
    }
    async selectPosition(){
        await this.fieldPosition.click();
        await this.page.getByRole('option', { name: 'eRD' }).click();
    }
    async fillInPassword(password){
        await this.fieldPassword.fill(password);
    }
    async fillInConfirmPassword(confirmPassword){
        await this.fieldConfirmPassword.fill(confirmPassword);
    }
    async pressButtonSubmit(){
        await this.buttonSubmit.click();
    }
    async pressButtonCancel(){
        await this.buttonCancelButton.click();
    }
    async pressButtonConfirmCancel(){
        await this.buttonConfirmCancel.click();
    }
    async chooseTabClose(){
        await this.tabClose.click();
    }
    async chooseTabAll(){
        await this.tabAll.click();
    }
    async chooseTabOpen(){
        await this.tabOpen.click();
    }

    async deleteAdmin(){
        await this.page.getByTestId('delete-button').click();
        await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
    }
    async chooseAdminOfToggleForClose(){
        await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-admin-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/app-toggle-button/div').click()
        await this.page.getByRole('button', { name: 'ปิดการใช้งาน' }).click();   
     }

     async chooseAdminofToggleForOpen() {
        await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-admin-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/app-toggle-button/div').click()
     }

     async fillInSearch(search){
        await this.fieldSearch.fill(search);
        console.log("OA1-ADMIN ");
     }
     async backHomepageAdmin(){
        await this.page.goto('https://admin.aura-dev.site/product/manufacturer');
     }
}
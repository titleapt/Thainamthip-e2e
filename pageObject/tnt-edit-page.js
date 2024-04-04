const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

exports.TNTEditPage = class TNTEditPage {

    constructor(page) {
        this.page = page;
        this.tabInformation = page.getByText('ข้อมูลร้านค้า');
        this.fieldStoreName = page.getByPlaceholder('กรอกชื่อร้านค้า');
        this.fieldRegisteredName = page.getByPlaceholder('กรอกชื่อที่จดทะเบียน');
        this.fieldTaxID = page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร');
        this.fieldFirstName = page.getByPlaceholder('กรอกชื่อ', { exact: true });
        this.fieldLastName = page.getByPlaceholder('กรอกนามสกุล');
        this.fieldMobilePhoneNo = page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ');
        this.fieldBankAccountName = page.getByPlaceholder('กรอกชื่อบัญชีรับเงิน');
        this.fieldBankServiceProvider = page.locator('[name=code]').getByRole('combobox');
        this.fieldBankAccountNo = page.getByPlaceholder('กรอกเลขที่บัญชีรับเงิน');
        this.fieldPostCode = page.locator('#postCode');
        this.fieldSubdistrict = page.locator('[name=subdistrict]').getByRole('combobox');
        this.fieldAddress = page.locator('#address');
        this.buttoncheck = page.getByRole('checkbox');
        this.fieldbillingPostCode = page.locator('#billingPostCode');
        this.fieldbillingSubdistrict = page.locator('[name=billingSubdistrict]').getByRole('combobox');
        this.fieldbillingAddress = page.locator('#billingAddress');
        this.buttonSave = page.getByText('บันทึก');
        this.logo = page.locator('input[type=file]');
        this.deleteBtn = page.locator(`//div[@class=\'del\']//img[1]`);
        this.comfirmDeleteBtn = page.locator(`//button[text()='ลบ']`)

    }
    
    async editStoreName(StoreName) {
        await this.tabInformation.click();
        await this.fieldStoreName.fill(StoreName);
        await expect(this.fieldStoreName).toHaveValue(StoreName);
    }
    async editRegisteredName(RegisteredName) {
        await this.fieldRegisteredName.fill(RegisteredName);
        await expect(this.fieldRegisteredName).toHaveValue(RegisteredName);
    }
    async editTaxID(TaxID) {
        await this.fieldTaxID.fill(TaxID);
        await expect(this.fieldTaxID).toHaveValue(TaxID);
    }
    async editFirstNameAndLastName(FirstName, LastName) {
        await this.fieldFirstName.fill(FirstName);
        await this.fieldLastName.fill(LastName);
        await expect(this.fieldFirstName).toHaveValue(FirstName);
        await expect(this.fieldLastName).toHaveValue(LastName);
    }
    async editMobilePhoneNo(MobilePhoneNo) {
        await this.fieldMobilePhoneNo.fill(MobilePhoneNo);
        await expect(this.fieldMobilePhoneNo).toHaveValue(MobilePhoneNo);
    }
    async editBankAccountName(BankAccountName) {
        await this.fieldBankAccountName.fill(BankAccountName);
        await expect(this.fieldBankAccountName).toHaveValue(BankAccountName);
    }
    async editBankServiceProvider(RegistrantSubdistrict) {  // ตัวอย่าง RegistrantSubdistrict = ธนาคารทหารไทยธนชาต
        // await this.page.getByTitle('Clear all').click();
        await this.fieldBankServiceProvider.click();
        await this.page.getByRole('option', { name: RegistrantSubdistrict, exact: true }).click();
    }
    async editBankAccountNo(BankAccountNo) {
        await this.fieldBankAccountNo.fill(BankAccountNo);
        await expect(this.fieldBankAccountNo).toHaveValue(BankAccountNo);
    }
    async editPostCode(PostCode) {
        await this.fieldPostCode.fill(PostCode);
        await expect(this.fieldPostCode).toHaveValue(PostCode);
    }
    async editSubdistrict(Subdistrict) {    // ตัวอย่าง Subdistrict = สามเสนนอก
        await this.page.getByTitle('Clear all').nth(1).click();
        await this.fieldSubdistrict.click();
        await this.page.getByRole('option', { name: Subdistrict, exact: true }).click();
    }
    async editAddress(Address) {
        await this.fieldAddress.fill(Address);
        await expect(this.fieldAddress).toHaveValue(Address);
    }
    async checkbox(BillingPostCode) {
        const Checkbox = await this.buttoncheck.isChecked();
        if (Checkbox) {
        // const Checkbox = await this.buttoncheck.count();
        // if (Checkbox > 0) {
            await this.buttoncheck.uncheck();
        }
        await this.fieldbillingPostCode.fill(BillingPostCode);
    }
    async editbillingPostCode(BillingSubdistrict) {
        await this.fieldbillingSubdistrict.click();
        await this.page.getByRole('option', { name: BillingSubdistrict, exact: true }).click();
    
    }
    async editbillingAddress(BillingAddress) {
        await this.fieldbillingAddress.fill(BillingAddress);
        await expect(this.fieldbillingAddress).toHaveValue(BillingAddress);
    }
    async buttonSavesdit() {
        await this.buttonSave.click();
        await expect(this.page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
    }

    async editLogo(filePath) {
        const element = await this.deleteBtn.isVisible(); //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ

        if (element) {    //ตรวจสอบว่ามีปุ่มลบไหม
            await this.deleteBtn.click();       //ถ้ามี กดปุ่มลบ
            await this.comfirmDeleteBtn.click();           //กดปุ่มลบบน Modal
            await this.logo.setInputFiles(filePath)
            await expect(this.page.locator(`//p[text()=' โลโก้ร้านค้า ']`)).toHaveText('โลโก้ร้านค้า');
            await this.page.waitForTimeout(20000);
        } else {
            await this.logo.setInputFiles(filePath)
        }
    }
        // async editLogo(filePath) {
    //     // const element = this.deleteBtn; //กำหนดตัวแปรเพื่อใช้ในการตรวจสอบ
        
    //     // if (await element.isVisible()) {    //ตรวจสอบว่ามีปุ่มลบไหม
    //     //     await this.deleteBtn.click();       //ถ้ามี กดปุ่มลบ
    //     //     await this.comfirmDeleteBtn.click();           //กดปุ่มลบบน Modal
    //     //     await this.logo.setInputFiles(filePath)
    //     //     await expect(this.page.locator(`//p[text()=' โลโก้ร้านค้า ']`)).toHaveText('โลโก้ร้านค้า');
    //     //     //await page.waitForTimeout(10000);
    //     // } else {
    //     //     await this.logo.setInputFiles(filePath)
    //     // }

    // }
}
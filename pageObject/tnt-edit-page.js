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
        // this.fieldBankServiceProvider = page.getByRole('option', { name: `${registrantSubdistrict}`, exact: true });
        this.fieldBankServiceProvider = page.locator('[name=code]').getByRole('combobox'); 
        // this.buttonFilterTumbol = page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]`);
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
    // async editBankServiceProvider(BankServiceProvider) {
    //     const regisInformation = page.locator('[name=code]').getByRole('combobox').click();
    //     await regisInformation.fieldBankServiceProvider.fill(BankServiceProvider);
    //     // await this.fieldBankServiceProvider.fill(BankServiceProvider);
    // }
    async editBankServiceProvider(BankServiceProvider) {
        await this.fieldBankServiceProvider.click();
        await page.getByRole('option', { name: `${BankServiceProvider}`, exact: true }).click();
        // await this.fieldBankServiceProvider.fill(BankServiceProvider);
        // await expect(this.fieldBankServiceProvider).toHaveValue(BankServiceProvider);
    }
    

    // async selectButtonFilterTumbol() {
    //     await expect(this.buttonFilterTumbol).toBeVisible();
    //     await this.buttonFilterTumbol.click();
    // }
}

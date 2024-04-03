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
        this.buttonFilterTumbol = page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]`);
    }
    async editStoreName(StoreName) {
        await this.tabInformation.click();
        await this.fieldStoreName.fill(StoreName);
    }
    async editRegisteredName(RegisteredName) {
        await this.fieldRegisteredName.fill(RegisteredName);
    }
    async editTaxID(TaxID) {
        await this.fieldTaxID.fill(TaxID);
    }
    async editFirstNameAndLastName(FirstName, LastName) {
        await this.fieldFirstName.fill(FirstName);
        await this.fieldLastName.fill(LastName);
    }
    async selectButtonFilterTumbol() {
        await expect(this.buttonFilterTumbol).toBeVisible();
        await this.buttonFilterTumbol.click();
    }
}

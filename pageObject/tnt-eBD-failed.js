const { expect } = require("@playwright/test");
const { default: test } = require("node:test");

exports.TNTErrormessage = class TNTErrormessage {
    constructor(page) {
        this.page = page
        this.delBankAccountName = page.locator('id=bankAccountName')
        this.bankAccountNo = page.locator('id=bankAccountNo');
        this.addressPostcode = page.locator('id=postCode')
        this.billlingAddress = page.locator('div:nth-child(3) > .col-md-12 > .ng-untouched > .form-group > .invalid-feedback')
        this.messageError_bankAccountNo = page.getByText('กรุณากรอกข้อมูล')
        this.messageError_postCode = page.getByText('กรุณากรอกข้อมูล').first()
        this.messageError_subDistrict = page.getByText('กรุณากรอกข้อมูล').nth(1)
        this.messageError_district = page.getByText('กรุณากรอกข้อมูล').nth(2)
        this.messageErroe_province = page.getByText('กรุณากรอกข้อมูล').nth(3)
    }
    async errormessageInformation(text) {
        await expect(this.page.getByText(text)).toBeVisible();
    }

    async errormessageShopAddres(text) {
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async checkErrorMessageOfRegistrantInformation(){
        await this.bankAccountNo.scrollIntoViewIfNeeded()
        await expect(this.messageError_bankAccountNo).toHaveText('กรุณากรอกข้อมูล')
      }
      async checkErrorMessageOfAddress(){
        await this.bankAccountNo.scrollIntoViewIfNeeded()
        await expect(this.messageError_postCode).toHaveText('กรุณากรอกข้อมูล')
        await expect(this.messageError_subDistrict).toHaveText('กรุณากรอกข้อมูล')
        await expect(this.messageError_district).toHaveText('กรุณากรอกข้อมูล')
        await expect(this.messageErroe_province).toHaveText('กรุณากรอกข้อมูล')
      }
      async checkErrorMessageOfBilling(){
        await expect(this.billlingAddress).toHaveText('กรุณากรอกข้อมูล')
      }
}
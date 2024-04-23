const { expect } = require("@playwright/test");
const { default: test } = require("node:test");

exports.TNTErrormessage = class TNTErrormessage {
    constructor(page) {
        this.page = page
        this.delBankAccountName = page.locator('id=bankAccountName')
        this.bankAccountNo = page.locator('id=bankAccountNo');
        this.addressPostcode = page.locator('id=postCode')
        this.storeName = page.locator('id=name')
        this.address = page.locator('id=address')
        this.messageError_store = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[1]/app-input/div/div')
        this.messageError_postCodeForCreate = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[1]/app-input/div/div')
        this.messageError_bankAccountNo = page.getByText('กรุณากรอกข้อมูล')
        this.messageError_postCode = page.getByText('กรุณากรอกข้อมูล').first()
        this.messageError_subDistrict = page.getByText('กรุณากรอกข้อมูล').nth(1)
        this.messageError_district = page.getByText('กรุณากรอกข้อมูล').nth(2)
        this.messageError_province = page.getByText('กรุณากรอกข้อมูล').nth(3)
    }
    async errormessageInformation(text) {
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async errormessageShopAddres(text) {
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async checkErrorMessageStore(text){
        await this.storeName.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async checkErrorMessageAddressStore(){
        await this.address.scrollIntoViewIfNeeded()
        await expect(this.messageError_postCodeForCreate).toHaveText('กรุณากรอกข้อมูล')
        await expect(this.messageError_sub_districtForCreate).toHaveText('กรุณากรอกข้อมูล')
        await expect(this.messageError_districtForCreate).toHaveText('กรุณากรอกข้อมูล')
        await expect(this.messageError_provinceForCreate).toHaveText('กรุณากรอกข้อมูล')
    }
    async checkErrorMessageAddress(){
        await expect(this.messageError_addressForCreate).toHaveText('กรุณากรอกข้อมูล')
    }
    async checkErrorMessageOfRegistrantInformation(text){
        await this.bankAccountNo.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async checkErrorMessageOfPostCode(text){
        await this.bankAccountNo.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfSubDistrict(text){
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfDistrict(text){
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfProvince(text){
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfBilling(text){
        await expect(this.page.getByText(text).nth(1)).toBeVisible();
    }
}

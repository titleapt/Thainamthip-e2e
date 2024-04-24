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
        this.tel_no = page.locator('id=phoneNumber')
        this.errorMessage_tax_id_notComplete = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[3]/app-input/div/div')
        this.messageError_store = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[1]/app-input/div/div')
        this.messageError_postCodeForCreate = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[1]/app-input/div/div')
        this.messageError_addressForCreate = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[4]/div[2]/div[2]/div/app-input/div/div')
        this.messageError_postCodeBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[1]/app-input/div/div')
        this.messageError_sub_districtBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[2]/app-select/div/div')
        this.messageError_districtBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[3]/app-input/div/div')
        this.messageError_provinceBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[4]/app-input/div/div')
        this.messageError_addressBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[3]/div/app-input/div/div')
        this.messageError_bankAccountNo = page.getByText('กรุณากรอกข้อมูล')
        this.messageError_postCode = page.getByText('กรุณากรอกข้อมูล').first()
        this.messageError_subDistrict = page.getByText('กรุณากรอกข้อมูล').nth(1)
        this.messageError_district = page.getByText('กรุณากรอกข้อมูล').nth(2)
        this.messageError_province = page.getByText('กรุณากรอกข้อมูล').nth(3)
    }
    async errormessageInformation_shopName(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[1]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_taxID(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[3]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_taxIDnot(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[3]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_firstName(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[1]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_lastName(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[2]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_phoneNumber(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[3]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_bankAccountName(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[1]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_bank(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[2]/app-select/div/div')).toHaveText(text);
    }
    async errormessageInformation_bankAccountNo(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[3]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_shopPostCode(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[1]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_shopSubdistrict(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[2]/app-select/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_shopDistrict(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[3]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_shopProvince(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[4]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_shopAddress(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[4]/div[2]/div[2]/div/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_billingPostCode(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[1]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_billingSubdistrict(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[2]/app-select/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_billingDistrict(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[3]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_billingProvince(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[4]/app-input/div/div')).toHaveText(text);
    }
    async errormessageShopAddres_billingAddress(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[5]/div[2]/div[3]/div/app-input/div/div')).toHaveText(text);
    }
    async errormessageTaxIdNotComplete(text){
        await this.storeName.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async errormessageTelNoNotComplete(text){
        await this.tel_no.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async checkErrorMessageStore(text) {
        await this.storeName.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async errormessageBillingAddress(text) {
        await this.address.scrollIntoViewIfNeeded()
        await expect(this.messageError_postCodeBilling).toHaveText(text)
        await expect(this.messageError_sub_districtBilling).toHaveText(text)
        await expect(this.messageError_districtBilling).toHaveText(text)
        await expect(this.messageError_provinceBilling).toHaveText(text)
        await expect(this.messageError_addressBilling).toHaveText(text)
    }
    async checkErrorMessageAddress(text) {
        await expect(this.messageError_addressForCreate).toHaveText(text)
    }
    async checkErrorMessageOfRegistrantInformation(text) {
        await this.bankAccountNo.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async checkErrorMessageOfPostCode(text) {
        await this.bankAccountNo.scrollIntoViewIfNeeded()
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfSubDistrict(text) {
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfDistrict(text) {
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfProvince(text) {
        await expect(this.page.getByText(text).first()).toBeVisible();
    }
    async checkErrorMessageOfBilling(text) {
        await expect(this.page.getByText(text).nth(1)).toBeVisible();
    }
    async clearDropdownButton(text) {
        await expect(this.page.getByTitle('Clear all').first()).toBeVisible();
        await this.page.getByTitle('Clear all').first().click();
    }
}

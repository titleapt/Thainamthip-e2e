//tnt-ebd-page
const { expect } = require("@playwright/test");
const { GenEmail } = require("../gen-email");

exports.TNTEbdPage = class TNTEbdPage {
    constructor(page) {    
        this.page = page;
        this.tabenable = page.locator(`(//div[@class='tab-section']//div)[1]`);
        this.tabdisable = page.locator(`(//div[@class='tab-section']//div)[2]`);
        this.tabboth = page.locator(`(//div[@class='tab-section']//div)[3]`);
        this.tabDocument = page.getByText("เอกสารร้านค้า");

        this.button_add_stockist = page.getByText("เพิ่มร้านค้าส่ง");
        this.button_edit_stockist = page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/img[1]`);
        this.buttonDelete = page.locator('//div[@class=\'del\']//img[1]');
        this.input_email = page.locator('//*[@id="email"]');
        this.upload_logo = page.locator('input[type=file]');

        this.fieldStoreName = page.locator('id=name');
        this.fieldRegisteredName = page.locator('id=registeredName');
        this.fieldTaxID = page.locator('id=taxId');
        this.fieldFirstName = page.locator('id=firstName');
        this.fieldLastName = page.locator('id=lastName');
        this.fieldMobilePhoneNo = page.locator('id=phoneNumber');
        this.fieldBankAccountName = page.locator('id=bankAccountName');
        this.fieldBankServiceProvider = page.locator("[name=code]").getByRole("combobox");
        this.fieldBankAccountNo = page.locator('id=bankAccountNo');
        this.fieldPostCode = page.locator('id=postCode');
        this.fieldSubdistrict = page.locator("[name=subdistrict]").getByRole("combobox");
        this.fieldAddress = page.locator('id=address');
        this.buttoncheck = page.getByRole("checkbox");

        this.fieldbillingPostCode = page.locator('id=billingPostCode');
        this.fieldbillingSubdistrict = page.locator("[name=billingSubdistrict]").getByRole("combobox");
        this.fieldbillingAddress = page.locator('id=billingAddress');

        this.buttonSave = page.locator(`//a[contains(@class,'btn-submit btn')]`);
        this.deleteBtn = page.locator(`//div[@class=\'del\']//img[1]`);
        this.comfirmDeleteBtn = page.locator(`//button[text()='ลบ']`);
        this.buttonClearAll = page.getByTitle('Clear all').first();
        this.clearPostCode = page.locator('id=postCode');
        
        this.messageError_bankAccountNo = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[1]/app-input/div/div')
        this.messageError_store = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[1]/app-input/div/div')
        this.messageError_postCodeForCreate = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[4]/div[2]/div[1]/div[1]/app-input/div/div')
        this.messageError_taxId_noComplete = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[3]/app-input/div/div')
        this.messageError_phoneNumberNoComplete = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[3]/div[2]/div[2]/div[3]/app-input/div/div')
        this.messageError_addressForCreate = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[4]/div[2]/div[2]/div/app-input/div/div')
        this.messageError_bankAccountNo = page.getByText('กรุณากรอกข้อมูล')
        this.messageError_postCode = page.getByText('กรุณากรอกข้อมูล').first()
        this.messageError_subDistrict = page.getByText('กรุณากรอกข้อมูล').nth(1)
        this.messageError_district = page.getByText('กรุณากรอกข้อมูล').nth(2)
        this.messageError_province = page.getByText('กรุณากรอกข้อมูล').nth(3)
        this.messageError_postCodeBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[1]/app-input/div/div')
        this.messageError_sub_districtBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[2]/app-select/div/div')
        this.messageError_districtBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[3]/app-input/div/div')
        this.messageError_provinceBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[2]/div[4]/app-input/div/div')
        this.messageError_addressBilling = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/app-form/app-form-detail/form/div/div[5]/div[2]/div[3]/div/app-input/div/div')        
    }
    async gotoHomePage(){
        await this.page.locator("id=menu-item-icon-0").click();
    }
    async gotoStockistPage() {
        await this.page.goto('https://tnt-admin-dev.odd.works/stockist');
        await expect(this.page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
    }
    async gotoStockistPageByAddBtn() {
        await this.button_add_stockist.click();
    }
    async gotoStockistPageByEditBtn() {
        await this.button_edit_stockist.click();
    }
    async clickButtonAddStockist() {
        await this.button_add_stockist.click();
    }
    async gotoStockistPageEditByEnable(){
        await this.tabenable.click();
    }
    async gotoStockistPageEditByDisable(){
        await this.tabdisable.click();
    }
    async gotoStockistPageEditByBoth(){
        await this.tabboth.click();
    }
    async changeStatus(){
        await this.page.locator('//*[@id="flexSwitchCheckChecked"]').click();
        await this.page.waitForTimeout(5000);
        await this.page.getByText('บันทึก').click();
    }
    async fillInEmail(text) {
        const genEmail = new GenEmail();
        const generatedEmail = await genEmail.generateEmail(text); 
        await this.input_email.fill(generatedEmail); 
        await expect(this.input_email).toHaveValue(generatedEmail);
    }
    async uploadLogo() {
    const element = await this.buttonDelete.isVisible();
        if (element) {
            await this.deleteBtn.click();
            await this.comfirmDeleteBtn.click();
            const filePath = 'data-test/upload-file.png';
            await this.page.setInputFiles('input[type=file]', filePath);
        } else {
            const filePath = 'data-test/upload-file.png';
            await this.page.setInputFiles('input[type=file]', filePath);
        }
    }
    async fillInStoreName(StoreName) { 
        await this.fieldStoreName.fill(StoreName);
        await expect(this.fieldStoreName).toHaveValue(StoreName);
    }
    async fillInRegisteredName(RegisteredName) {
        await this.fieldRegisteredName.fill(RegisteredName);
        await expect(this.fieldRegisteredName).toHaveValue(RegisteredName);
    }
    async fillInTaxId(TaxID) {
        await this.fieldTaxID.fill(TaxID);
        await expect(this.fieldTaxID).toHaveValue(TaxID);
    }
    async fillInFirstName(FirstName) {
        await this.fieldFirstName.fill(FirstName);
        await expect(this.fieldFirstName).toHaveValue(FirstName);
    }
    async fillInLastName(LastName) {
        await this.fieldLastName.fill(LastName);
        await expect(this.fieldLastName).toHaveValue(LastName);
    }
    async fillInTelNo(MobilePhoneNo) {
        await this.fieldMobilePhoneNo.fill(MobilePhoneNo);
    }
    async fillInNameAccount(BankAccountName) {
        await this.fieldBankAccountName.fill(BankAccountName);
        await expect(this.fieldBankAccountName).toHaveValue(BankAccountName);
    }
    async chooseYourBankServiceProvider(RegistrantSubdistrict) {
        const clearAll = await this.buttonClearAll.isVisible();
        if (clearAll){
            await this.buttonClearAll.click();
            await this.fieldBankServiceProvider.click();
            await this.page.getByRole("option", { name: RegistrantSubdistrict, exact: true }).click();
        } else {
            await this.fieldBankServiceProvider.click();
            await this.page.getByRole("option", { name: RegistrantSubdistrict, exact: true }).click();
        }
        
    }
    async fillInBankAccountNo(BankAccountNo) {
        await this.fieldBankAccountNo.fill(BankAccountNo);
        await expect(this.fieldBankAccountNo).toHaveValue(BankAccountNo);
    }
    async fillInPostCode(PostCode) {
        await this.clearPostCode.clear();
        await this.fieldPostCode.fill(PostCode);
        await expect(this.fieldPostCode).toHaveValue(PostCode);
    }
    async chooseYourSubDistrict(subDistrict) {
        await this.fieldSubdistrict.click();
        await this.page.getByRole('option', { name: subDistrict, exact: true }).click();
    }
    async fillInAddress(Address){
        await this.fieldAddress.fill(Address);
    }
    async checkboxSameAddress() {
        await this.buttoncheck.click();
    }
    async checkboxForCasefailed(BillingPostCode) {
        const Checkbox = await this.buttoncheck.isChecked();
        if (Checkbox) { 
        await this.buttoncheck.uncheck();
        } else {
        await this.page.locator("[id=billingPostCode]").clear();
        await this.page.locator("[id=billingAddress]").clear();
        }
    }
    async checkboxForEdit(text) {
        const Checkbox = await this.buttoncheck.isChecked();
        if (Checkbox) { 
        await this.buttoncheck.uncheck();
        await this.fieldbillingPostCode.fill(text);
        } else {
        await this.page.locator("[id=billingPostCode]").clear();
        await this.fieldbillingPostCode.fill(text);
        }
    }
    async fillInbillingSubdistrict(BillingSubdistrict) {
        await this.fieldbillingSubdistrict.click();
        await this.page.getByRole("option", { name: BillingSubdistrict, exact: true }).click();
    }
    async fillInbillingAddress(BillingAddress) {
        await this.fieldbillingAddress.fill(BillingAddress);
        await expect(this.fieldbillingAddress).toHaveValue(BillingAddress);
    }
    async clickSaveButton(){
        await this.buttonSave.click();
    }
    async clearDropdownButton(text) {
        await expect(this.page.getByTitle('Clear all').first()).toBeVisible();
        await this.page.getByTitle('Clear all').first().click();
    }
    async errormessageAddStockist_storeName(text){
        await expect(this.messageError_store).toHaveText(text)
    }
    async errormessageAddStockist_address(text){
        await expect(this.messageError_addressForCreate).toHaveText(text)
    }
    async errormessageAddStockist_billingAddress(text){
        await expect(this.messageError_addressBilling).toHaveText(text)
    }
    async errormessageAddstockist_taxIdNoComplete(text){
        await expect(this.messageError_taxId_noComplete).toHaveText(text)
    }
    async errormessageAddstockist_phoneNumberNoComplete(text){
        await expect(this.messageError_phoneNumberNoComplete).toHaveText(text)
    }
    async errormessageInformation_shopName(text) {
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[1]/div[1]/app-input/div/div')).toHaveText(text);
    }
    async errormessageInformation_taxID(text) {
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
}
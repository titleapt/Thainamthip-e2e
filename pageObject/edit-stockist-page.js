const { expect } = require("@playwright/test");

exports.AddStockistPage = class AddStockistPage {
  constructor(page) {
    this.page = page;
    this.button_edit_stockist = page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/img[1]`).click();
    this.input_email = page.getByPlaceholder('กรอกอีเมล');
    this.upload_image = page.locator('//*[@id="1"]')
    this.input_store_name = page.getByPlaceholder("กรอกชื่อร้านค้า");
    this.registered_name = page.getByPlaceholder("กรอกชื่อที่จดทะเบียน")
    this.tax_id = page.getByPlaceholder("กรอกเลขประจำตัวผู้เสียภาษีอากร")
    this.first_name = page.getByPlaceholder("กรอกชื่อ", { exact: true })
    this.last_name = page.getByPlaceholder("กรอกนามสกุล")
    this.tel_no = page.getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือ")
    this.name_account = page.getByPlaceholder("กรอกชื่อบัญชีรับเงิน")
    this.bank_account = page.locator('ng-value-container').filter({ hasText: /^เลือกธนาคารบัญชีรับเงิน$/ })//.first().click();
    this.bank_name = page.getByRole("option", { name: "ธนาคารกรุงศรีอยุธยา" })
    this.number_account = page.getByPlaceholder("กรอกเลขที่บัญชีรับเงิน")
    // this.passcode = 
    // this.district =
    // this.address =
  }
  async clickButtonAddStockist() {
    await this.button_edit_stockist.click(); // add
    // await expect(page.locator('//html[1]/body[1]/app-root[1]/app-layout-main[1]/div[1]/div[1]/div[1]/app-create[1]/app-form[1]/app-form-detail[1]/form[1]/div[1]/div[1]/div[2]/div[2]/div[3]')).toHaveText('-');
  }
  async inputEmail(text) {
    await expect(this.input_email).toBeVisible;
    await this.input_email.fill(text);
  }
  async uploadImage(image) {
    await this.upload_image.setInputFiles(image);
  }
  async inputStoreName(text) {
    await this.input_store_name.fill(text);
  }
  async inputRegisteredName(text){
    await this.registered_name.fill(text);
  }
  async inputTaxId(text){
    await this.tax_id.fill(text);
  }
  async inputFirstName(text){
    await this.first_name.fill(text);
  }
  async inputLastName(text){
    await this.last_name.fill(text);
  }
  async inputTelNo(text){
    await this.tel_no.fill(text);
  }
  async inputNameAccount(text){
    await this.name_account.fill(text);
  }
  async chooseYourBank(){
    await this.bank_account.click();
    await this.bank_name.click();
  }  
  async inputNumberAccount(text){
    await this.number_account(text)
  }
};

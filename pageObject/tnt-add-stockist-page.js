const { expect } = require("@playwright/test");
const { GenEmail } = require("../pageObject/gen-email");

exports.AddStockistPage = class AddStockistPage {
  constructor(page) {
    this.page = page;
    this.button_add_stockist = page.getByText("เพิ่มร้านค้าส่ง");
    this.input_email = page.locator('//*[@id="email"]');
    this.upload_logo = page.locator('//*[@id="1"]');
    this.input_store_name = page.getByPlaceholder("กรอกชื่อร้านค้า");
    this.registered_name = page.getByPlaceholder("กรอกชื่อที่จดทะเบียน");
    this.tax_id = page.getByPlaceholder("กรอกเลขประจำตัวผู้เสียภาษีอากร");
    this.first_name = page.getByPlaceholder("กรอกชื่อ", { exact: true });
    this.last_name = page.getByPlaceholder("กรอกนามสกุล");
    this.tel_no = page.getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือ");
    this.name_account = page.getByPlaceholder("กรอกชื่อบัญชีรับเงิน");
    this.bank_account = page.locator('[name=code]').getByRole('combobox');
    this.no_account = page.getByPlaceholder("กรอกเลขที่บัญชีรับเงิน");
    this.post_code = page.locator("#postCode");
    this.sub_district = page.locator('[name=subdistrict]').getByRole('combobox');
    this.address = page.locator('#address')
    this.checkbox_same_address = page.getByRole("checkbox");
    this.ok_button = page.getByText('บันทึก')
  }
  
  async clickButtonAddStockist() {
    await this.button_add_stockist.click();
  }
  async inputEmail(text) {
    const genEmail = new GenEmail();
    const generatedEmail = await genEmail.generateEmail(text); 
    await this.input_email.fill(generatedEmail); 
    await expect(this.input_email).toHaveValue(generatedEmail);
  }
  async uploadLogo(image) {
    await this.upload_logo.setInputFiles(image);
  }
  async inputStoreName(text) {
    await this.input_store_name.fill(text);
    await expect(this.input_store_name).toHaveValue(text);
  }
  async inputRegisteredName(text) {
    await this.registered_name.fill(text);
    await expect(this.registered_name).toHaveValue(text);
  }
  async inputTaxId(text) {
    await this.tax_id.fill(text);
    await expect(this.tax_id).toHaveValue(text);
  }
  async inputFirstName(text) {
    await this.first_name.fill(text);
    await expect(this.first_name).toHaveValue(text);
  }
  async inputLastName(text) {
    await this.last_name.fill(text);
    await expect(this.last_name).toHaveValue(text);
  }
  async inputTelNo(text) {
    await this.tel_no.fill(text);
  }
  async inputNameAccount(text) {
    await this.name_account.fill(text);
    await expect(this.name_account).toHaveValue(text);
  }
  async chooseYourBank(bank) {
    await this.bank_account.click();
    await this.page.getByRole("option", { name: bank, exact: true }).click();
  }
  async inputNoAccount(text) {
    await this.no_account.fill(text);
    await expect(this.no_account).toHaveValue(text);
  }
  async inputPostCode(text) {
    await this.post_code.fill(text);
    await expect(this.post_code).toHaveValue(text);
  }
  async chooseYourSubDistrict(subDistrict) {
    await this.sub_district.click();
    await this.page.getByRole('option', { name: subDistrict, exact: true }).click();
  }
  async inputAddress(text){
    await this.address.fill(text);
  }
  async checkboxSameAddress() {
    await this.checkbox_same_address.click();
  }
  async clickOkButton(){
    await this.ok_button.click();
  }
};

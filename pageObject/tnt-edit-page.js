const { expect } = require("@playwright/test");
const { chromium } = require("@playwright/test");
const exp = require("constants");

exports.TNTEditPage = class TNTEditPage {
  constructor(page) {
    this.page = page;
    this.tabInformation = page.getByText("ข้อมูลร้านค้า");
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
    this.logo = page.locator("input[type=file]");
    this.deleteBtn = page.locator(`//div[@class=\'del\']//img[1]`);
    this.comfirmDeleteBtn = page.locator(`//button[text()='ลบ']`);
    this.buttonClearAll = page.getByTitle('Clear all').first();
    this.buttonDelete = page.locator('//div[@class=\'del\']//img[1]');
    this.bankAccountNo = page.locator('id=bankAccountNo');
    this.messageError_bankAccountNo = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div/div[3]/div[2]/div[3]/div[1]/app-input/div/div')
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
    await expect(this.fieldFirstName).toHaveValue(FirstName);
    await this.fieldLastName.fill(LastName);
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
  async editBankServiceProvider(RegistrantSubdistrict) {
    // ตัวอย่าง RegistrantSubdistrict = ธนาคารทหารไทยธนชาต
    await expect(this.buttonClearAll).toBeVisible();
    await this.buttonClearAll.click();
    await this.fieldBankServiceProvider.click();
    await this.page.getByRole("option", { name: RegistrantSubdistrict, exact: true }).click();
  }
  async editBankAccountNo(BankAccountNo) {
    await this.fieldBankAccountNo.fill(BankAccountNo);
    await expect(this.fieldBankAccountNo).toHaveValue(BankAccountNo);
  }
  async editPostCode(PostCode) {
    await this.page.locator("[id=postCode]").clear();
    await this.fieldPostCode.fill(PostCode);
    await expect(this.fieldPostCode).toHaveValue(PostCode);
  }
  async editSubdistrict(Subdistrict) {  // ตัวอย่าง Subdistrict = สามเสนนอก
    await this.fieldSubdistrict.click();
    await this.page.getByRole("option", { name: Subdistrict, exact: true }).click();
  }
  async editAddress(Address) {
    await this.fieldAddress.fill(Address);
    await expect(this.fieldAddress).toHaveValue(Address);
  }
  async checkbox(BillingPostCode) {
    const Checkbox = await this.buttoncheck.isChecked();
    if (Checkbox) { //true
      await this.buttoncheck.uncheck();
      await this.fieldbillingPostCode.fill(BillingPostCode);
    } else {
      await this.page.locator("[id=billingPostCode]").clear();
      await this.fieldbillingPostCode.fill(BillingPostCode);
    }// false
  }
  async editbillingPostCode(BillingSubdistrict) {
    await this.fieldbillingSubdistrict.click();
    await this.page.getByRole("option", { name: BillingSubdistrict, exact: true }).click();
  }
  async editbillingAddress(BillingAddress) {
    await this.fieldbillingAddress.fill(BillingAddress);
    await expect(this.fieldbillingAddress).toHaveValue(BillingAddress);
  }
  async buttonSaveedit() {
    await this.buttonSave.click();
  }
  async checkErrorMessage(){
    await this.bankAccountNo.scrollIntoViewIfNeeded()
    await expect(this.messageError_bankAccountNo).toHaveText('กรุณากรอกข้อมูล')
  }
  async editLogo() {
    const element = await this.buttonDelete.isVisible();
    if (element) {
      await this.page.locator(`//div[@class=\'del\']//img[1]`).click();
      await this.page.locator(`//button[text()='ลบ']`).click();
      const filePath = 'data-test/upload-file.png';
      await this.page.setInputFiles('input[type=file]', filePath);
      await this.page.waitForTimeout(3000);
    } else {
      const filePath = 'data-test/upload-file.png';
      await this.page.setInputFiles('input[type=file]', filePath);
      await this.page.waitForTimeout(3000);
    }
  }
};

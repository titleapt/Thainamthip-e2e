const { expect } = require("@playwright/test");

exports.StatusPending = class StatusPending {
  constructor(page) {
    this.page = page;
    this.chooseId = page.locator(
      "//html[1]/body[1]/app-root[1]/app-layout-main[1]/div[1]/div[1]/div[1]/app-list[1]/div[2]/div[2]/app-datatable[1]/div[1]/table[1]/tbody[1]/tr[4]/td[6]/div[1]/button[1]/i[1]"
    );
    this.fieldStoreName = page.getByPlaceholder("กรอกชื่อร้านค้า")
    this.fieldName = page.getByTestId("firstName").getByPlaceholder("กรอกชื่อ");
    this.fieldSurname = page.getByPlaceholder("กรอกนามสกุล");
    this.fieldTaxNumber = page.getByPlaceholder(
      "กรอกเลขประจำตัวผู้เสียภาษีอากร"
    );
    this.fieldMobileNo = page.getByTestId("mobilePhoneNumber").getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือ");
    this.fieldSecondMobile = page.getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือสำรอง")
    this.fieldEmail = page.getByPlaceholder("กรอกอีเมล")

    this.selectFieldCustomerType = page.getByTestId('customerTypeId').getByRole('combobox')
    this.fieldCustomerType = page.getByRole('option', { name: 'TT-DSD', exact: true })
    this.selectFieldStoreType = page.getByTestId('storeTypeId').getByRole('combobox')
    this.fieldStoreType =  page.getByRole('option', { name: 'ร้านอาหาร', exact: true })
    this.selectFieldStarHours = page.getByTestId('startHours').getByRole('combobox')
    this.fieldStarHours = page.getByRole('option', { name: '01' })
    this.selectFieldStarMin = page.getByTestId('startMin').getByRole('combobox')
    this.fieldStartMin = page.getByRole('option', { name: '00' })
    this.selectFieldEndHours = page.getByTestId('endHours').getByRole('combobox')
    this.fieldEndHours = page.getByRole('option', { name: '03' })
    this.selectFieldEndMin = page.getByTestId('endMin').getByRole('combobox')
    this.fieldEndMin = page.getByRole('option', { name: '01' })
    this.selectFieldDayOpen1 = page.getByText("อ", { exact: true })
    this.selectFieldDayOpen2 = page.getByText("ศ", { exact: true })

    this.fieldPostCode = page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์')
    this.selectFieldSubdistrict = page.getByTestId('subdistrict').getByRole('combobox')
    this.fieldSubdistrict = page.getByRole('option', { name: 'จันทรเกษม' })
    this.fieldAddress =  page.getByTestId('address').getByPlaceholder('กรอกที่อยู่')
    this.checkBlockAddress = page.getByTestId("isUseAddress")

    this.buttonSubmit = page.getByTestId("submit");
  }
  async chooseIds() {
    await this.chooseId.click();
  }
  async editStoreName(storeName) {
    await this.fieldStoreName.fill(storeName);
  }
  async editName(name) {
    await this.fieldName.fill(name);
  }
  async editSurname(surname) {
    await this.fieldSurname.fill(surname);
  }
  async editTaxNumber(taxNumber) {
    await this.fieldTaxNumber.fill(taxNumber);
  }
  async editMobileNo(mobileNo) {
    await this.fieldMobileNo.fill(mobileNo);
  }
  async editSecondMobile(secondMobile) {
    await this.fieldSecondMobile.fill(secondMobile);
  }
  async editMail(email) {
    await this.fieldEmail.fill(email);
  }
  async editSelectFieldCustomerType() {
    await this.selectFieldCustomerType.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('customerTypeId').getByRole('textbox').click();
  }
  async inputFieldCustomerType() {
    await this.fieldCustomerType.click();
  }
  async editSelectFieldStoreType() {
    await this.selectFieldStoreType.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('storeTypeId').getByRole('textbox').click();
  }
  async inputFieldStoreType() {
    await this.fieldStoreType.click();
  }
  async editSelectFieldStarHours() {
    await this.selectFieldStarHours.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('startHours').getByRole('textbox').click();
  }
  async inputFieldStarHours() {
    await this.fieldStarHours.click();
  }
  async editSelectFieldStarMin() {
    await this.selectFieldStarMin.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('startMin').getByRole('textbox').click();
  }
  async inputFieldStarMin() {
    await this.fieldStartMin.click();
  }
  async editSelectFieldEndHours() {
    await this.selectFieldEndHours.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('endHours').getByRole('textbox').click();
  }
  async inputFieldEndHours() {
    await this.fieldEndHours.click();
  }
  async editSelectFieldEndMin() {
    await this.selectFieldEndMin.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('endMin').getByRole('textbox').click();
  }
  async inputFieldEndMin() {
    await this.fieldEndMin.click();
  }
  async editSelectFieldDayOpen1() {
    await this.selectFieldDayOpen1.click();
  }
  async editSelectFieldDayOpen2() {
    await this.selectFieldDayOpen2.click();
  }
  async editFieldPostCode(postCode) {
    await this.fieldPostCode.fill(postCode);
  }
  async editSelectFieldSubdistrict() {
    await this.selectFieldSubdistrict.click();
    await page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
    await page.getByTestId('subdistrict').getByRole('textbox').click();
  }
  async inputFieldSubdistrict() {
    await this.fieldSubdistrict.click();
  }
  async editFieldAddress(address) {
    await this.fieldAddress.fill(address);
  }
  async editCheckBlockAddress() {
    await this.checkBlockAddress.check();
  }
  async clickButton() {
    await this.buttonSubmit.click();
  }
};

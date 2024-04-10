const { expect } = require("@playwright/test");
const { chromium } = require("@playwright/test");

const inputFiled = {
    storeName: "เทสชื่อร้านสาขา2",
    firstName: "เทสชื่อ",
    lastName: "เทสนามสกุล",
    taxId: "1111122222333",
    mobileNo: "0914144069",
    mobileSec: "",
    email: "",
    cusType: "TT-DS",
    storeType: "ร้านเบ็ดเตล็ด",
    openHours: "08",
    openMin: "00",
    closeH: "20",
    closeM: "30",
    postCode: "10230",
    subdistrict: "ลาดพร้าว",
    address: "100/226",
    billpoCode: "10230",
    billsubdistrict: "ลาดพร้าว",
    billaddress: "100/226",
  };
exports.fieldInformation = class fieldInformation {
  constructor(page) {
    this.page = page;

    this.status = page.getByTestId("status").getByRole("combobox");

    this.fieldShopName = page.getByPlaceholder("กรอกชื่อร้านค้า");
    this.fieldFirstName = page.locator("id=firstName");
    this.fieldLastName = page.getByPlaceholder("กรอกนามสกุล");
    this.fieldTaxId = page.getByPlaceholder("กรอกเลขประจำตัวผู้เสียภาษีอากร");
    this.fieldMoblie = page.locator("id=mobilePhoneNumber");
    this.fieldMoblieSec = page.getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือสำรอง");
    this.fieldEmail = page.getByPlaceholder("กรอกอีเมล");
    this.typeStore = page.getByTestId("storeTypeId").getByRole("combobox");
    this.startHR = page.getByTestId("startHours").getByRole("combobox");
    this.startMin = page.getByTestId("startMin").getByRole("combobox");
    this.endHR = page.getByTestId('endHours').getByRole('combobox');
    this.endMin = page.getByTestId('endMin').getByRole('combobox');
    this.monDay = page.getByText("จ", { exact: true });
    this.tueDay = page.getByText("อ", { exact: true });
    this.wedDay = page.getByText("พ", { exact: true });
    this.thuDay = page.getByText("พฤ", { exact: true });
    this.firDay = page.getByText("ศ", { exact: true });
    this.satDay = page.getByText("ส", { exact: true });
    this.sunDay = page.getByText("อา", { exact: true });
    this.postCode = page.locator('//*[@id="postCode"]');
    this.subDistrict = page.getByTestId("subdistrict").getByRole("combobox");
    this.address = page.getByTestId('address').getByPlaceholder('กรอกที่อยู่');

    this.checkboxAddress = page.getByTestId("isUseAddress");

    this.buttonSubmit = page.getByTestId('submit');
    this.buttonCancel = page.getByTestId('cancel');
  }
  async changeStatus(){
    await this.status.click();
    await this.page.getByRole('option', { name: 'ปฏิเสธ' }).click();
    await this.page.getByTestId('rejectCategory').getByRole('textbox').click();
    await this.page.waitForTimeout(2000);
    await this.page.getByRole('option', { name: 'การเริ่มต้นใช้่งาน' }).click();
    await this.page.waitForTimeout(2000);
    await this.page.getByTestId('subRejectCategory').getByRole('textbox').click();
    await this.page.waitForTimeout(2000);
    await this.page.getByRole('option', { name: 'โซนไม่ครอบคลุม' }).click();
    await this.page.getByTestId('Rejected').click();
  }

  async editShopName() {
    await this.fieldShopName.fill(inputFiled.storeName);
  }

  async editFirstName() {
    await this.fieldFirstName.fill(inputFiled.firstName);
  }
  async editLastName() {
    await this.fieldLastName.fill(inputFiled.lastName);
  }
  async editTaxId() {
    await this.fieldTaxId.fill(inputFiled.taxId);
  }
  async editTypeStore() {
    await this.typeStore.click();
    await this.page.locator("#store-info").getByText("ข้อมูลร้านค้า").click();
    await this.typeStore.click();
    // await this.typeStore.selectOption({ name: 'ร้านเบ็ดเตล็ด' });

    await this.page.getByRole("option", { name: 'ร้านเบ็ดเตล็ด' }).click();
  }

  async editStartHR() {
    await this.startHR.click();
    await this.page.getByRole("option", { name: "08" }).click();
  }

  async editStartMin() {
    await this.startMin.click();
    await this.page.getByRole('option', { name: '30' }).click();
  }

  async editEndHR() {
    await this.endHR.click();
    await this.page.getByRole('option', { name: '20' }).click();
  }

  async editEndtMin() {
    await this.endMin.click();
    await this.page.getByRole('option', { name: '30' }).click();
  }

  async editOpenDay() {
    await this.satDay.click();
    await this.sunDay.click();
  }
  async editPostCode() {
    await this.postCode.fill(inputFiled.postCode);
  }
  async editSubDistrict(posecode) {
    await this.subDistrict.click();
    await this.page.getByRole('option', { name: 'ลาดพร้าว' }).click();
  }
  async editAddress() {
    await this.address.fill(inputFiled.address);
  
  }
  async editToSameAddress() {
    await this.checkboxAddress.check();
  }
  async submit() {
    await this.buttonSubmit.click();
    await this.page.waitForTimeout(2000);
  }
};
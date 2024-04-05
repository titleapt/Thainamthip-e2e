const { expect } = require("@playwright/test");
const { chromium } = require("@playwright/test");
const { parse } = require("path");

exports.TNTCreateRetail = class TNTCreateRetailer {
  constructor(page) {
    this.page = page;
    // this.textTitlePageName = page.getByText('รายละเอียดร้านค้าปลีก');

    this.addReTH = page.getByRole("link", { name: "เพิ่มร้านค้าปลีก" });
    this.addReEN = page.getByRole("link", { name: "Add Retailer" });
    // this.statusBar = page.locator('id=status');
    this.statusBar = page.getByTestId("status").getByRole("combobox");

    this.statusSeEN = page.getByRole("option", { name: "Pending" });
    // this.statusSeTH = page.getByRole('option', { name: 'รอดำเนินการ / ดราฟท์' });

    this.shopNameTH = page.getByPlaceholder("กรอกชื่อร้านค้า");
    this.firstNameTH = page.locator("id=firstName");
    this.lastNameTH = page.getByPlaceholder("กรอกนามสกุล");
    this.idTaxTH = page.getByPlaceholder("กรอกเลขประจำตัวผู้เสียภาษีอากร");
    this.moblieTH = page.locator("id=mobilePhoneNumber");
    this.moblieSecTH = page.getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือสำรอง");
    this.emailTH = page.getByPlaceholder("กรอกอีเมล");

    this.shopNameEN = page.getByPlaceholder("Enter store name");
    this.firstNameEN = page.getByPlaceholder("Enter first name");
    this.lastNameEN = page.getByPlaceholder("Enter last name");
    this.idTaxEN = page.getByPlaceholder("Enter Tax ID");
    this.moblieEN = page.getByPlaceholder("Enter mobile phone no.");
    this.moblieSecEN = page.getByPlaceholder("Enter second mobile phone no.");
    this.emailEN = page.getByPlaceholder("Enter email");

    this.dropCus = page.getByTestId("customerTypeId").getByRole("combobox");
    // this.CusSelect = page.getByRole('option', { name: 'TT-DS', exact: true });

    this.dorpStore = page.getByTestId("storeTypeId").getByRole("combobox");
    // this.storeSelect = page.getByRole('option', { name: 'ร้านเบ็ดเตล็ด' });

    // this.typeSelect = page.getByRole('option', { name: 'ร้านเบ็ดเตล็ด' });
    // this.typeSelect = page.locator(`//*[@id="ab1bd42f8aff-0"]`);

    this.startH = page.getByTestId("startHours").getByRole("combobox");
    // this.selectH = page.getByRole('option', { name: '02' });
    this.startM = page.getByTestId("startMin").getByRole("combobox");
    // this.selectM = page.getByRole('option', { name: '04' });

    this.tueDay = page.getByText("พ", { exact: true });
    this.thurDay = page.getByText("พฤ", { exact: true });
    this.firDay = page.getByText("ศ", { exact: true });

    this.poCode1 = page.locator('//*[@id="postCode"]');
    this.subDistrict = page.getByTestId("subdistrict").getByRole("combobox");
    // this.selectDistrict = page.getByRole('option', { name: 'ตลาดกระทุ่มแบน' });

    this.checkAddress = page.getByTestId("isUseAddress");
    //*[@id="billingPostCode"]
    this.checkPoCode = page.locator('//*[@id="billingPostCode"]');
    this.address1 = page.locator('//*[@id="address"]');
    //*[@id="address"]

    this.checkAddress = page.getByTestId("isUseAddress");

    //ที่อยู่จัดส่ง
    this.pocode2 = page.locator('//*[@id="billingPostCode"]');
    this.subDistrictBill = page
      .getByTestId("billingSubdistrict")
      .getByRole("combobox");
    // this.selectDistrictBill = page.getByRole('option', { name: 'คลองมะเดื่อ' });
    this.billAddress = page.locator('//*[@id="billingAddress"]');

    this.subMit = page.getByTestId('submit'); //*[@id="retailerName"]/div[2]/a[2]
  }

  async gotoCreateRePage() {
    // await this.addReTH.click();
    await this.addReTH.click();
  }
  async backToHomePAge() {
    await this.page.locator('app-side-bar div').filter({ hasText: /^ร้านค้าปลีก$/ }).click();
  }

  async selectApprove() {
    await this.statusBar.click();
    await this.page.getByRole("option", { name: "อนุมัติ" }).click();
  }
  async selectPending() {
    await this.statusBar.click();
    await this.page
      .getByRole("option", { name: "รอดำเนินการ / ดราฟท์" })
      .click();
  }
  async fillRetailerInfo(
    shopname,
    firsname,
    lastname,
    idtax,
    moblie,
    mobliesec,
    email
  ) {
    await this.shopNameTH.fill(shopname);
    await this.firstNameTH.fill(firsname);
    await this.lastNameTH.fill(lastname);
    await this.idTaxTH.fill(idtax);
    await this.moblieTH.fill(moblie);
    await this.moblieSecTH.fill(mobliesec);
    await this.emailTH.fill(email);
  }
  async fillidTax(idtax) {
    await this.idTaxTH.fill(idtax);
  }
  async fillMoblie(moblie) {
    await this.moblieTH.fill(moblie);
  }
  async checkErrorTx(text) {
    await expect(this.page.getByText(text)).toBeVisible();
  }
  async checkErrorById(id,text) {
    await expect(this.page.getByTestId(id).getByText(text)).toBeVisible();
  }
  async fillMoblieSec(mobliesec) {
    await this.moblieSecTH.fill(mobliesec);
  }
  async fillEmail(email) {
    await this.emailTH.fill(email);
  }
  //----------------------------------
  async fillStoreInfo(custype, storetype, startHour, startMin, endhours, endmin) {
    //ประเภทลูกค้า
    await this.dropCus.click();
    await this.page.getByRole("option", { name: custype, exact: true }).click();
    //Dropdown ประเภทร้านค้า
    await this.dorpStore.click();
    await this.page.locator("#store-info").getByText("ข้อมูลร้านค้า").click();
    await this.dorpStore.click();
    await this.page.getByRole("option", { name: storetype }).click();
    //time
    await this.startH.click();
    await this.page.getByRole("option", { name: startHour }).click();
    await this.startM.click();
    await this.page.getByRole("option", { name: startMin }).click();

    await this.page.getByTestId("endHours").getByRole("combobox").click();
    await this.page.getByRole("option", { name: endhours }).click();
    await this.page.getByTestId("endMin").getByRole("combobox").click();
    await this.page.getByRole("option", { name: endmin }).click();

    //   ลองทำวันเป็น array
    await this.tueDay.click();
    await this.thurDay.click();
    await this.firDay.click();
  }
  async fillOpenTime(startHour, startMin) {
    
    //time
    await this.startH.click();
    await this.page.getByRole("option", { name: startHour }).click();
    await this.startM.click();
    await this.page.getByRole("option", { name: startMin }).click();


   
  }
  async fillCloseTime(endhours, endmin) {
    await this.page.getByTestId("endHours").getByRole("combobox").click();
    await this.page.getByRole("option", { name: endhours }).click();
    await this.page.getByTestId("endMin").getByRole("combobox").click();
    await this.page.getByRole("option", { name: endmin }).click();
  }


  //------------
  async fillAddress1Info(posecode, subdis, address) {
    await this.poCode1.fill(posecode);
    await this.poCode1.press("Enter");
    await this.subDistrict.click();
    await this.page.getByText("ที่อยู่สำหรับการจัดส่ง").click();
    await this.subDistrict.click();
    await this.page.getByRole('option', { name: subdis }).click();
    await this.address1.fill(address);
  }

  async fillPostCode_1(posecode) {
    await this.poCode1.fill(posecode);
    await this.poCode1.press("Enter");
  
  }
  async dorpDownEmpty(a,b){
    await expect(this.page.getByTestId(a).getByRole(b)).toBeEmpty();
  }
  async fillSubDistrict_1(subdis) {
    await this.subDistrict.click();
    await this.page.getByText("ที่อยู่สำหรับการจัดส่ง").click();
    await this.subDistrict.click();
    await this.page.getByRole('option', { name: subdis }).click();
  
  }
  async fillAddress_1(address) {
    await this.address1.fill(address);
  }
  async checkFilterSubdistrict(a) {
    await this.subDistrict.click();
    await expect(this.page.getByRole('option', { name: a })).toBeVisible();
    await this.page.getByText("ที่อยู่สำหรับการจัดส่ง").click();
  }
  async checkFilterByDistrict(a,b) {
    await expect(this.page.locator('//*[@id="district"]')).toHaveValue(a);
    await expect(this.page.locator('//*[@id="province"]')).toHaveValue(b);
  }

  
  async chooseSameAd() {
    await this.checkAddress.check();
  }

  async fillAddressBill(posecode, subdis, address) {
    await this.pocode2.fill(posecode);
    await this.subDistrictBill.click();
    await this.page.getByText("ที่อยู่สำหรับออกเอกสารทางการเงิน").click();
    await this.subDistrictBill.click();
    await this.page.getByRole("option", { name: subdis }).click();
    await this.billAddress.fill(address);
  }
  async subMitNew() {
    await this.subMit.click();
    // await this.page.getByTestId('submit').click();
  }
  async notSubmit() {
    await this.page.getByTestId('cancel').click();
    await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
  }
};

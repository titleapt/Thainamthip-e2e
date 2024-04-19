const { expect } = require("@playwright/test");

exports.StatusPending = class StatusPending {
  constructor(page) {
    this.page = page;
    this.chooseId = page.locator(
      "//html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/button[1]"
    );
    this.selectStatus = page.getByTestId('status').getByRole('combobox');
    this.selectApprove = page.getByRole('option', { name: 'อนุมัติ' });
    this.selectPending = page.getByRole('option', { name: 'รอดำเนินการ / ดราฟท์' });
    this.selectReject = page.getByRole('option', { name: 'ปฏิเสธ', exact: true });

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
    this.fieldCustomerType1 = page.getByRole('option', { name: 'TT-DSD', exact: true })
    this.fieldCustomerType2 = page.getByRole('option', { name: 'TT-DS', exact: true })
    this.selectFieldStoreType = page.getByTestId('storeTypeId').getByRole('combobox')
    this.fieldStoreType1 =  page.getByRole('option', { name: 'ร้านอาหาร', exact: true })
    this.fieldStoreType2 =  page.getByRole('option', { name: 'ร้านเบ็ดเตล็ด', exact: true })
    this.selectFieldStarHours = page.getByTestId('startHours').getByRole('combobox')
    this.fieldStarHours = page.getByRole('option', { name: '01' })
    this.selectFieldStarMin = page.getByTestId('startMin').getByRole('combobox')
    this.fieldStartMin = page.getByRole('option', { name: '00' })
    this.selectFieldEndHours = page.getByTestId('endHours').getByRole('combobox')
    this.fieldEndHours = page.getByRole('option', { name: '03' })
    this.selectFieldEndMin = page.getByTestId('endMin').getByRole('combobox')
    this.fieldEndMin1 = page.getByRole('option', { name: '01' })
    this.fieldEndMin2 = page.getByRole('option', { name: '00' })
    this.selectFieldDayOpen1 = page.getByText('อ', { exact: true })
    this.selectFieldDayOpen2 = page.getByText('ศ', { exact: true })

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
  async selectStatusApprove() {
    await expect(this.page.getByTestId('status').getByRole('combobox')).toBeVisible();
    await this.page.getByTestId('status').getByRole('combobox').click();
    await this.page.getByRole('option', { name: 'อนุมัติ' }).click();
  }
  async selectStatusReject() {
    await expect(this.page.getByTestId('status').getByRole('combobox')).toBeVisible();
    await this.page.getByTestId('status').getByRole('combobox').click();
    await this.page.getByRole('option', { name: 'ปฏิเสธ' }).click();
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
  }
  async inputFieldCustomerType1() {
    await this.fieldCustomerType1.click();
  }
  async inputFieldCustomerType2() {
    await this.fieldCustomerType2.click();
  }
  async editSelectFieldStoreType() {
    await this.selectFieldStoreType.click();
  }
  async inputFieldStoreType1() {
    await this.fieldStoreType1.click();
  }
  async inputFieldStoreType2() {
    await this.fieldStoreType2.click();
  }
  async editSelectFieldStarHours() {
    await this.selectFieldStarHours.click();
  }
  async inputFieldStarHours() {
    await this.fieldStarHours.click();
  }
  async editSelectFieldStarMin() {
    await this.selectFieldStarMin.click();
  }
  async inputFieldStarMin() {
    await this.fieldStartMin.click();
  }
  async editSelectFieldEndHours() {
    await this.selectFieldEndHours.click();
  }
  async inputFieldEndHours() {
    await this.fieldEndHours.click();
  }
  async editSelectFieldEndMin() {
    await this.selectFieldEndMin.click();
  }
  async inputFieldEndMin1() {
    await this.fieldEndMin1.click();
  }
  async inputFieldEndMin2() {
    await this.fieldEndMin2.click();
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

  async popupReject() {
    await expect(this.page.getByTestId('rejectCategory').getByRole('combobox')).toBeVisible();
    await this.page.getByTestId('rejectCategory').getByRole('combobox').click();
    await this.page.getByRole('option', { name: 'ประสิทธิภาพ' }).click();
    await this.page.getByTestId('subRejectCategory').getByRole('combobox').click();
    await this.page.getByRole('option', { name: 'เสร็จสิ้นการสั่งซื้อที่ยังไม่ได้ส่ง' }).click();
    await this.page.getByTestId('Rejected').click();
  }

  async notChooseSubRejectCategory() {
    await expect(this.page.getByTestId('rejectCategory').getByRole('combobox')).toBeVisible();
    await this.page.getByTestId('rejectCategory').getByRole('combobox').click();
    await this.page.getByRole('option', { name: 'ประสิทธิภาพ' }).click();
    await this.page.getByTestId('Rejected').click();
  }

  async inputComment() {
    await this.page.getByPlaceholder('แสดงความคิดเห็น').click();
    await this.page.getByPlaceholder('แสดงความคิดเห็น').fill('testcomment');
    await this.page.getByTestId('Rejected').click();
  }

  async buttonCancelReject(){
    await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
  }

  async buttonLogout(){
    await this.page.locator('app-nav-bar i').nth(2).click();
    await this.page.getByText('ออกจากระบบ').click();
    await this.page.getByRole('button', { name: 'ตกลง' }).click();
  }

  async buttonCancel(){
    await this.page.getByTestId('cancel').click();
    await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
  }

  async addStore(){
    await this.page.getByRole("link", { name: "เพิ่มร้านค้าปลีก" }).click();
    await this.selectStatus.click();
    await this.selectPending.click();
    await this.buttonSubmit.click();
    await this.page.locator('app-side-bar div').filter({ hasText: /^ร้านค้าปลีก$/ }).click();
  }
};

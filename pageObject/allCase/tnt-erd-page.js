const { expect } = require("@playwright/test");
exports.TNTErdPage = class TTErdPage {
    constructor(page) {
        this.page = page;
        this.selectId = page.locator(
            'xpath=/html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/button[1]'
          );

        this.addReteailer = page.getByRole("link", { name: "เพิ่มร้านค้าปลีก" })
        this.tabPending = page.getByText('รอดำเนินการ');
        this.tabApprove = page.getByText('อนุมัติแล้ว');
        this.tabRejected = page.getByText('ปฏิเสธ');

        this.statusBar = page.getByTestId("status").getByRole("combobox");
        this.statusApprove = page.getByRole('option', { name: 'อนุมัติ' });
        this.statusPending = page.getByRole('option', { name: 'รอดำเนินการ / ดราฟท์' });
        this.statusReject = page.getByRole('option', { name: 'ปฏิเสธ'});

        this.fieldStoreName = page.getByPlaceholder("กรอกชื่อร้านค้า")
        this.fieldName = page.getByTestId("firstName").getByPlaceholder("กรอกชื่อ");
        this.fieldSurname = page.getByPlaceholder("กรอกนามสกุล");
        this.fieldTaxNumber = page.getByPlaceholder("กรอกเลขประจำตัวผู้เสียภาษีอากร");
        this.fieldMobileNo = page.getByTestId("mobilePhoneNumber").getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือ");
        this.fieldSecondMobile = page.getByPlaceholder("กรอกหมายเลขโทรศัพท์มือถือสำรอง")
        this.fieldEmail = page.getByPlaceholder("กรอกอีเมล")

        this.selectFieldCustomerType = page.getByTestId('customerTypeId').getByRole('combobox')
        this.selectFieldStoreType = page.getByTestId('storeTypeId').getByRole('combobox')
        this.selectFieldStarHours = page.getByTestId('startHours').getByRole('combobox')
        this.selectFieldStarMin = page.getByTestId('startMin').getByRole('combobox')
        this.selectFieldEndHours = page.getByTestId('endHours').getByRole('combobox')
        this.selectFieldEndMin = page.getByTestId('endMin').getByRole('combobox')

        this.fieldPostCode = page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์')
        this.selectFieldSubdistrict = page.getByTestId('subdistrict').getByRole('combobox')
        this.fieldAddress =  page.getByTestId('address').getByPlaceholder('กรอกที่อยู่')

        this.checkBlock = page.getByTestId("isUseAddress")

        this.buttonSubmit = page.getByTestId("submit");
        this.buttonCancel = page.getByTestId('cancel')
        this.buttonComfirmCancel = page.getByRole('button', { name: 'ยืนยัน' })

        this.rejectCategory = page.getByTestId('rejectCategory').getByRole('combobox')
        this.selectOptionReject = page.getByRole('option', { name: 'ประสิทธิภาพ' })
        this.subRejectCategory = page.getByTestId('subRejectCategory').getByRole('combobox')
        this.selectOptionSubReject = page.getByRole('option', { name: 'เสร็จสิ้นการสั่งซื้อที่ยังไม่ได้ส่ง' })
        this.fieldComment = page.getByPlaceholder('แสดงความคิดเห็น')
        this.buttonCancelReject = page.getByRole('button', { name: 'ยกเลิก' })
        this.buttonComfirmReject = page.getByTestId('Rejected')
    }
    async addRetailer() {
        await this.addReteailer.click();
    }
    async chooseID() {
        await this.selectId.click();
    }
    async gotoPendingTab() {
        await this.tabPending.click();
    }
    async gotoApproveTab() {
        await this.tabApprove.click();
    }
    async gotoRejectedTab() {
        await this.tabRejected.click();
    }
    async chooseStatusApprove() {
        await this.statusBar.click();
        await this.statusApprove.click()
    }
    async chooseStatusPending() {
        await this.statusBar.click();
        await this.statusPending.click()
    }
    async chooseStatusReject() {
        await this.statusBar.click();
        await this.statusReject.click()
    }
    async fillStoreName(storeName) {
        await this.fieldStoreName.fill(storeName);
    }
    async fillName(name) {
        await this.fieldName.fill(name);
    }
    async fillSurname(surname) {
        await this.fieldSurname.fill(surname);
    }
    async fillTaxNumber(taxNumber) {
        await this.fieldTaxNumber.fill(taxNumber);
    }
    async fillMobileNo(mobileNo) {
        await this.fieldMobileNo.fill(mobileNo);
    }
    async fillSecondMobile(secondMobile) {
        await this.fieldSecondMobile.fill(secondMobile);
    }
    async fillEmail(email) {
        await this.fieldEmail.fill(email);
    }
    async fillStoreInfo(custype, storetype) {
        //ประเภทลูกค้า
        await this.selectFieldCustomerType.click();
        await this.page.getByRole("option", { name: custype, exact: true }).click();
        //Dropdown ประเภทร้านค้า
        await this.selectFieldStoreType.click();
        await this.page.locator("#store-info").getByText("ข้อมูลร้านค้า").click();
        await this.selectFieldStoreType.click();
        await this.page.getByRole("option", { name: storetype, exact: true  }).click();
    
      }
    async fillOpenTime(startHour, startMin) {
        await this.selectFieldStarHours.click();
        await this.page.getByRole("option", { name: startHour }).click();
        await this.selectFieldStarMin.click();
        await this.page.getByRole("option", { name: startMin }).click();
    
      }
      async fillCloseTime(endhours, endmin) {
        await this.selectFieldEndHours.click();
        await this.page.getByRole("option", { name: endhours }).click();
        await this.selectFieldEndMin.click();
        await this.page.getByRole("option", { name: endmin }).click();
      }
      async fillDayWork(day) {
        await this.page.getByText(day, { exact: true }).click();
      }
      async fillPostCode(postCode) {
        await this.fieldPostCode.fill(postCode);
      }
      async chooseSubdistrict(subdistrict) {
        await this.selectFieldSubdistrict.click();
        await this.page.getByRole('option', { name: subdistrict}).click();
      }
      async fillAddress(address) {
        await this.fieldAddress.fill(address);
      }
      async checkBlockAddress() {
        await this.checkBlock.click();
      }
      async pressButtonSubmit() {
        await this.buttonSubmit.click();
      }
      async pressButtonCancel() {
        await this.buttonCancel.click();
        await this.buttonComfirmCancel.click();
      }
      async chooseRejectCategory() {
        await this.rejectCategory.click();
        await this.selectOptionReject.click();
      }
      async chooseSubRejectCategory() {
        await this.subRejectCategory.click();
        await this.selectOptionSubReject.click();
      }
      async fillComment(comment) {
        await this.fieldComment.fill(comment);
      }
      async pressButtonCancelReject() {
        await this.buttonCancelReject.click();
      }
      async pressButtonComfirmReject() {
        await this.buttonComfirmReject.click();
      }
      async chooseaApproveCategory() {
        await this.page.getByTestId('approveCategory').getByRole('textbox').click();
        await this.page.getByText('เอกสารที่อัปโหลดหายไป').click();
      }
      async fillApproveComment() {
        await this. page.getByPlaceholder('แสดงความคิดเห็น').fill('test');
      }
      async pressButtonComfirmApprove() {
        await this.page.getByTestId('Approved').click();
      }
      async backToHomePage() {
        await this.page.locator('app-side-bar div').filter({ hasText: /^ร้านค้าปลีก$/ }).click();
      }
      async checkErrorTx(text) {
        await expect(this.page.getByText(text)).toBeVisible();
      }
      async checkErrorById(id, text) {
        await expect(this.page.getByTestId(id).getByText(text)).toBeVisible();
      }
      async clearAllField() {
        await this.page.locator('id=firstName').clear();
        await this.page.locator('id=lastName').clear();
        await this.page.locator('id=taxId').clear();
        await this.page.locator('id=mobilePhoneNumber').clear();
        await this.page.locator('id=secondaryPhoneNumber').clear();
        await this.page.locator('id=email').clear();
        await this.page.getByTestId('customerTypeId').getByTitle('Clear all').click();
        await this.page.locator('id=postCode').clear();
        await this.page.getByTestId('address').getByPlaceholder('กรอกที่อยู่').clear();
        await this.page.getByTestId('isUseAddress').uncheck();
        await this.page.locator('id=billingPostCode').clear();
        await this.page.locator('id=billingAddress').clear();
        
    }

    async gotoDocument () {
        await this.page.getByText('เอกสารร้านค้า').click();
    }
    async gotouploadIDcard () {
        await this.page.locator('.card').first()
        const filePath = './data-test/Group 7.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
        
    }

    async gotouploadLiquorLicense() {
        await this.page.locator(`//div[@class='card'])[2]`)
        const filePath = './data-test/Group 8.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
    }

    async gotouploadTobaccoLicense () {
        await this.page.locator(`//div[@class='card'])[3]`)
        const filePath = './data-test/Group 8.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);

    }

    async gotouploadStorePicture () {
        await this.page.locator('div:nth-child(8) > .mt-2 > .ng-untouched > .card-container > .card').click();
        const filePath = './data-test/Group 8.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
    }

    async gotouploadPORPOR20 () {
        await this.page.locator('div:nth-child(10) > .mt-2 > .ng-untouched > .card-container > .card').click();
        const filePath = './data-test/Group 8.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
    }
    async pressButtonSubmitImg(){
        await this.page.getByText('บันทึก').click();
    }


    
}
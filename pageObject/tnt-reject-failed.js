const { expect } = require('@playwright/test');

exports.CaseFailed = class CaseFailed {
    constructor(page) {
        this.page = page;
       
    }

    async gotodeleteStatus() {

        await this.page.getByTitle('Clear all').click();

    }

    async gotofiledStoreName() {
        await this.page.getByPlaceholder('กรอกชื่อร้านค้า').click();
        await this.page.getByPlaceholder('กรอกชื่อร้านค้า').type('สบายดี');
        // await this.page.getByTestId('firstName').getByPlaceholder('กรอกชื่อ').click();
    }

    async gotofiledName() {
        await this.page.locator('id=firstName').fill('นัน');
        // await this.page.getByPlaceholder('กรอกนามสกุล').click();
    }
    async gotofiledLastName() {
        await this.page.locator('id=lastName').fill('กันนา');
        // await this.page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').click();
        await this.page.locator('id=taxId').fill('1-1111-11111-119');
        // await this.page.getByTestId('mobilePhoneNumber').getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
        await this.page.locator('id=mobilePhoneNumber').fill('091-2345678');
        // await this.page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือสำรอง').click();
        await this.page.locator('id=secondaryPhoneNumber').fill('091-3456678');
        // await this.page.getByPlaceholder('กรอกอีเมล').click();
        await this.page.locator('id=email').fill('test@test.com');
}
}
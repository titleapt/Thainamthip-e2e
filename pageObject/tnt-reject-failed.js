const { expect } = require('@playwright/test');

exports.CaseFailed = class CaseFailed {
    constructor(page) {
        this.page = page;
       
    }

    async gotodeleteStatus() {

        await this.page.getByTitle('Clear all').click();

    }

    async gotofiledStoreName() {
        // await this.page.getByPlaceholder('กรอกชื่อร้านค้า').click();
        await this.page.getByPlaceholder('กรอกชื่อร้านค้า').type('สบายดี');
        
    }

    async gotofiledName() {
        // await this.page.getByTestId('firstName').getByPlaceholder('กรอกชื่อ').click();
        await this.page.locator('id=firstName').fill('นัน');
    
    }
    async gotofiledLastName() {
        // await this.page.getByPlaceholder('กรอกนามสกุล').click();
        await this.page.locator('id=lastName').fill('กันนา');
    }

    async gotofiledTaxID() {
        // await this.page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').click();
        await this.page.locator('id=taxId').fill('1-1111-11111-119');
    }

    async gotofiledmobilephonenumber() {
        // await this.page.getByTestId('mobilePhoneNumber').getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
        await this.page.locator('id=mobilePhoneNumber').fill('091-2345678');
    }

    async gotofiledmobilephonenumbernotcomplete() {
        // await this.page.getByTestId('mobilePhoneNumber').getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
        await this.page.locator('id=mobilePhoneNumber').fill('091-23458');
    }
    
    async gotofiledsecondphonenumber() {
        // await this.page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือสำรอง').click();
        await this.page.locator('id=secondaryPhoneNumber').fill('091-3456678');
    }

    async gotofiledemail() {
        // await this.page.getByPlaceholder('กรอกอีเมล').click();
        await this.page.locator('id=email').fill('test@test.com');
}
    async gotoChangeStatus() {

        await this.page.getByTestId('status').getByRole('combobox').click();
        await this.page.getByRole('option', { name: 'อนุมัติ' }).click();
        
}

    async gotoApporved() {
        await this.page.getByTestId('Approved').click();
    }
    async gotofiledAddress() {

        // await this.page.getByTestId('postCode').click();
        await this.page.locator('id=postCode').clear();
        await this.page.locator('id=postCode').fill('20000');
        // await this.page.getByTestId('subdistrict').getByText('ตำบล *').click();
    }

    async gotofiledTaxID() {
        await this.page.locator('id=taxId').fill('1-1111-11111-11');
    } 
}
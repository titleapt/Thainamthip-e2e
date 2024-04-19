const { expect } = require("@playwright/test");

exports.TNTErrormessage = class TNTErrormessage {
    constructor(page) {
        this.checkerrormessage = page.getByTestId('/html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail').getByText('กรุณากรอกข้อมูล');
    }


    async errorMessageChecking() {
        await expect(this.checkerrormessage.toHaveText("กรุณากรอกข้อมูล"));
    }
}
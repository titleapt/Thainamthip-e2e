const { expect } = require("@playwright/test");

exports.TNTuploadfilePage = class TNTuploadfilePage {
    constructor(page) {
        this.page = page;
        this.tabDocument = page.getByText("เอกสารร้านค้า");
        this.buttonDelete = page.locator(`/html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-document/form/div[1]/div[2]/div/div/div/div/div/img`);

    }





    async clickDocumenttab() {
        await this.tabDocument.click();
    }

    async editIDcard() {
        const element = await this.buttonDelete.isVisible();
        if (element) {
            await this.buttonDelete.click();
            await this.page.locator(`//button[text()='ลบ']`).click();
            await this.page.locator('.card').first()
            const filePath = 'data-test/image1.png';
            await this.page.setInputFiles('input[type=file]', filePath);
        } else {
            await this.page.locator('.card').first()
            const filePath = 'data-test/image1.png';
            await this.page.setInputFiles('input[type=file]', filePath);
        }
    }
};
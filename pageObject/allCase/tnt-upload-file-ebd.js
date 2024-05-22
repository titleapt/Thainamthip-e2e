const { expect } = require("@playwright/test");

exports.TNTuploadfilePage = class TNTuploadfilePage {
    constructor(page) {
        this.page = page;
        this.tabDocument = page.getByRole('button', { name: 'เอกสารร้านค้า' });
        this.buttonDelete = page.locator(`/html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-document/form/div[1]/div[2]/div/div/div/div/div/img`);
    }
    async clickDocumenttab() {
        await this.tabDocument.isVisible();
        // await expect(this.tabDocument).toBeVisible();
        await this.tabDocument.click();
        await this.page.waitForTimeout(1000);
    }
    async addIDcard() {
        const filePath = 'data-test/Fanta.png';
        await this.page.setInputFiles('input[type=file]', filePath);
    }
    async addLiquorLicense() {
        const filePath = 'data-test/Fanta.png';
        const filePath2 = 'data-test/Namthip.png';
        await this.page.setInputFiles('//*[@id="2"]', [filePath2, filePath, filePath2, filePath, filePath2]);
    }
    async addTobaccoLicense() {
        const filePath = 'data-test/image1.png';
        const filePath2 = 'data-test/Group 7.jpg';
        await this.page.setInputFiles('//*[@id="3"]', [filePath2, filePath, filePath2, filePath, filePath2]);
    }
    async addStorePicture() {
        const filePath = 'data-test/Fanta.png';
        const filePath2 = 'data-test/Namthip.png';
        await this.page.setInputFiles('//*[@id="4"]', [filePath2, filePath, filePath2, filePath, filePath2]);
    }
    async addPORPOR20() {
        const filePath = 'data-test/image1.png';
        const filePath2 = 'data-test/Group 8.jpg';
        await this.page.setInputFiles('//*[@id="5"]', [filePath2, filePath, filePath2, filePath, filePath2]);
    }
    async addUploadFileLargeSize() {
        const filePath = 'data-test/mock_id_card_large.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
    }
    async addUploadFileWrongType() {
        const filePath = 'data-test/wrong_type.gif';
        await this.page.setInputFiles('input[type=file]', filePath);
    }
    async errormessageUploadFile(text) {
        await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-document/form/div[1]/div[2]/div/div/div/div/div[2]/a').isVisible(text);
        await expect(this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-document/form/div[1]/div[2]/div/div/div/div/div[2]/a')).toHaveText(text);
        // await expect(this.page.getByText(text)).toBeVisible();
    }
};
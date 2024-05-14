const { expect } = require('@playwright/test')

exports.Uploadfile = class Uploadfile{

    constructor(page) {
        this.page = page;
        this.ButtonDocument = page.getByRole('button', { name: 'เอกสารร้านค้า' });
        
    }

    async gotoDocumentTab() {
        await this.ButtonDocument.click();

    }

    async uploadIDcard() {
        await this.page.locator(`//*[@id="1"]`).setInputFiles('data-test/image2.jpg')
    }

    async uploadLiquorLicense(){
        const filePath1 = './data-test/image1.png';
        const filePath2 = './data-test/image2.jpg';
        await this.page.locator(`//*[@id="2"]`).setInputFiles([filePath2, filePath2, filePath1, filePath2, filePath1]);
    }

    async uploadTobaccoLicense(){
        const filePath1 = './data-test/image1.png';
        const filePath2 = './data-test/image2.jpg';
        await this.page.locator(`//*[@id="3"]`).setInputFiles([filePath2, filePath2, filePath1, filePath2, filePath1]);
    }

    async uploadStorePicture(){
        const filePath1 = './data-test/image1.png';
        const filePath2 = './data-test/image2.jpg';
        await this.page.locator(`//*[@id="4"]`).setInputFiles([filePath2, filePath2, filePath1, filePath2, filePath1]);
    }

    async uploadPORPOR20(){
        const filePath1 = './data-test/image1.png';
        const filePath2 = './data-test/image2.jpg';
        await this.page.locator(`//*[@id="5"]`).setInputFiles([filePath2, filePath2, filePath1, filePath2, filePath1]);
    }

    async buttonsubmit() {
        await this.page.getByText('บันทึก').click();
    }

    async uploadFileIsNotPNG(){
    const filePath1 = './data-test/1ZDm.gif';
    await this.page.locator(`//*[@id="1"]`).setInputFiles(filePath1);
    }

    async uploadFileToBig(){
        const filePath1 = './data-test/mock_id_card_large.jpg';
        await this.page.locator(`//*[@id="1"]`).setInputFiles(filePath1);
        }
}


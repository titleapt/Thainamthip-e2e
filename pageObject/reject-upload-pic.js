const {expect} = require ("@playwright/test")


exports.eRDuploadreject = class eRDuploadreject {
    constructor (page) {
        this.page = page;

    }

    async gotoDocument (){
        await this.page.getByText('เอกสารร้านค้า').click();
    }

    async gotouploadIDcard (){
        await this.page.locator('.card').first()
        const filePath = './data-test/Group 7.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
        // await this.page.setInputFiles('data-test/Group 7.jpg');
        
    }

    async gotouploadLiquorLicense(){
        await this.page.locator('//*[@id="2"]').first()
        const filePath = './data-test/Group 8.jpg';
        await this.page.setInputFiles('input[type=file]', filePath);
        // await this.page.locator('body').setInputFiles('Group 8.jpg');
    }

    async gotouploadTobaccoLicense () {
        await this.page.locator('//*[@id="3"]')
        const filePath1 = './data-test/Group 7.jpg';
        const filePath2 = './data-test/Group 8.jpg';
        await this.page.setInputFiles('input[type=file]', filePath1 , filePath2);
        // await this.page.locator('body').setInputFiles(['Group 7.jpg', 'Group 8.jpg']);
    }

    async gotouploadStorePicture () {
        await this.page.locator('div:nth-child(8) > .mt-2 > .ng-untouched > .card-container > .card').click();
        await this.page.locator('body').setInputFiles(['Group 7.jpg', 'Group 8.jpg']);
    }

    async gotouploadPORPOR20 () {
        await this.page.locator('div:nth-child(10) > .mt-2 > .ng-untouched > .card-container > .card').click();
        await this.page.locator('body').setInputFiles('Group 7.jpg');
    }

}



// await page.getByRole('button', { name: 'เอกสารร้านค้า' }).click();
// await page.locator('.card').first().click();
// await page.locator('body').setInputFiles('Group 7.jpg');
// await page.locator('.card').first().click();
// await page.locator('body').setInputFiles('Group 8.jpg');
// await page.locator('div:nth-child(6) > .mt-2 > .ng-untouched > .card-container > .card').click();
// await page.locator('body').setInputFiles(['Group 7.jpg', 'Group 8.jpg']);
// await page.locator('div:nth-child(8) > .mt-2 > .ng-untouched > .card-container > .card').click();
// await page.locator('body').setInputFiles(['Group 7.jpg', 'Group 8.jpg']);
// await page.locator('div:nth-child(10) > .mt-2 > .ng-untouched > .card-container > .card').click();
// await page.locator('body').setInputFiles('Group 7.jpg');
// await page.getByText('บันทึก').click();
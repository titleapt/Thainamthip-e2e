const { expect } = require('@playwright/test');



exports.Manufacturer = class Manufacturer {
    constructor(page) {
        this.page = page;
        this.ManufacturerTab = page.locator(`//html/body/app-root/app-layout-main/div/div/div/app-landing/div/div/app-tab-button[1]`);
        this.AddManufacturer = page.getByTestId('add-manufacturer-button');
        this.ManufacturerNameTH = page.locator('id=name');
        this.ManufacturerNameEN = page.locator('id=nameEN');
        this.uploadfile = page.locator('id=image-input');
        this.submit = page.getByTestId('submit-button');
        this.buttonDeleteImg = page.locator('//*[@id="logoUrl"]/app-input-logo-image/div/div/div/div/div/div/img');
        this.buttonDeleteOnModal = page.locator(`//html/body/ngb-modal-window/div/div/app-modal-message/div[2]/div[4]/div[2]/button`);
        this.editbutton = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-manufacturer-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[4]/div/button[1]')
        this.deletebutton  = page.getByTestId('delete-button');
        this.apooveddelete = page.getByRole('button', { name: 'ยืนยัน' });
    }

    async gotoManufacturer(){
        await this.ManufacturerTab.click();

    }
    async gotoClickCreateManufacturer(){
        await this.AddManufacturer.click();

    }

    async gotofillinManufacturerNameTH(manufacturernameTH){
        await this.ManufacturerNameTH.fill(manufacturernameTH);

    }

    async gotofillinManufacturerNameEN(manufacturernameEN){
        await this.ManufacturerNameEN.fill(manufacturernameEN);

    }

    async gotoUploadPicture(){
        const filePath = 'data-test/test-picture-1.png';
        
        await this.page.setInputFiles('input[type=file]', filePath);
        await this.page.waitForTimeout(3000);
    }

    async gotosubmit(){
        await this.page.waitForTimeout(3000);
        await this.submit.click();
    }

    async gotoeditLogo() {
        const element = await this.buttonDeleteImg.isVisible();
        const filePath = 'data-test/test-picture-1.png';
        if (element) {
            await this.buttonDeleteImg.click();
            await this.buttonDeleteOnModal.click();
            await this.page.setInputFiles('input[type=file]', filePath);
            await this.page.waitForTimeout(3000);
        } else {
            await this.page.setInputFiles('input[type=file]', filePath);
            await this.page.waitForTimeout(3000);
        }
        }

        async gotoclickeditbutton() {
            await this.editbutton.click();
    
        }
    
        async gotoclickdeletebutton() {
            await this.deletebutton.click();
        }
        
        async gotoapporvedelete() {
            await this.apooveddelete.click();
        }
    }

        
    
  


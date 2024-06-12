const { expect } = require('@playwright/test');

exports.TNTBrandOA = class TNTBrandOA {
    constructor(page) {
        this.page = page;
        this.tapBrand = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/div/div/app-tab-button[2]/button');
        this.buttonAdd = page.getByRole('link', { name: 'เพิ่มแบรนด์' });
        this.buttonedit = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-brand-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[5]/div/button[1]');
        this.fieldBrandname = page.locator(`//input[@id='name']`);
        this.fieldBrandnameEN = page.locator(`//input[@id='nameEN']`);
        this.fieldManufacturer = page.locator('data-testid=manufacturer').getByRole("combobox");
        this.brandlogo = page.locator("input[type=file]");
        this.deleteBtn = page.locator(`//div[@class=\'del\']//img[1]`);
        this.comfirmDeleteBtn = page.locator(`//button[text()='ลบ']`);
        this.buttonSave = page.locator(`//button[@type='submit']`);
        this.buttonDeleteImg = page.locator('//*[@id="logoUrl"]/app-input-logo-image/div/div/div/div/div/div/img');
        this.buttonDeleteOnModal = page.locator(`//html/body/ngb-modal-window/div/div/app-modal-message/div[2]/div[4]/div[2]/button`);
        this.validateError_Suppliers = page.locator(`xpath=((//div[@class='invalid-feedback ng-star-inserted'])[2])`);
        this.validateError_brandNameTH = page.locator(`//*[@id="name"]/div/div`);
        this.validateError_brandNameEN = page.locator(` //*[@id="nameEN"]/div/div`);
        this.buttonClearAll = page.getByTitle('Clear all').first();
        this.buttonDelete = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-create/form/div[2]/div[2]/div[1]/div/a');
        this.buttonConfirmDelete = page.locator('//html/body/ngb-modal-window/div/div/app-modal-message/div[2]/div[4]/div[2]/button');
    }
 
    async Brandtap() {
        await this.tapBrand.click();
    }
    async addBrandbutton() {
        await this.buttonAdd.click();
    }
    async editBrandbutton() {
        await this.buttonedit.click();
    }
    async fillBrandname(Brandname) {
        await this.fieldBrandname.fill(Brandname);
        await expect(this.fieldBrandname).toHaveValue(Brandname);
    }
    async fillBrandnameEN(BrandnameEN) {
        await this.fieldBrandnameEN.fill(BrandnameEN);
        await expect(this.fieldBrandnameEN).toHaveValue(BrandnameEN);
    }
    async selectManufaturer(Manufacturer) {
        const element = await this.buttonClearAll.isVisible();
        if (element) {
            await this.buttonClearAll.click();
            await this.fieldManufacturer.click();
            await this.page.getByRole('option', { name: Manufacturer }).first().click();
        } else {
            await this.fieldManufacturer.click();
            await this.page.getByRole('option', { name: Manufacturer }).first().click();
        }
    }
    async clearManufaturer() {
        await this.buttonClearAll.click();      
    }
    async brandLogo(filePath) {
        const filePath1 = 'data-test/Fanta.png';
        await this.page.setInputFiles('input[type=file]', filePath1);
        await expect(this.page.locator(`//*[@id="logoUrl"]/app-input-logo-image/div/div/div/div/p`)).toHaveText('LOGO');
    }
    async editbrandLogo() {
        const element = await this.buttonDeleteImg.isVisible();
        const filePath2 = 'data-test/Fanta.png';
        if (element) {
            await this.buttonDeleteImg.click();
            await this.buttonDeleteOnModal.click();
            await this.page.setInputFiles('input[type=file]', filePath2);
            await this.page.waitForTimeout(1000);
        } else {
            await this.page.setInputFiles('input[type=file]', filePath2);
            await this.page.waitForTimeout(1000);
        } await expect(this.page.locator(`//*[@id="logoUrl"]/app-input-logo-image/div/div/div/div/p`)).toHaveText('LOGO');
    }
    async buttonSaveedit() {
        await this.buttonSave.click();
    }
    async errormessageEditBrand_Suppliers(text) {
        await expect(this.validateError_Suppliers).toHaveText(text);
    }
    async errormessageEditBrand_brandNameTH(text) {
        await expect(this.validateError_brandNameTH).toHaveText(text);
    }
    async errormessageEditBrand_brandNameEN(text) {
        await expect(this.validateError_brandNameEN).toHaveText(text);
    }
    async buttonDeleteBrand() {
        await this.buttonDelete.click();
    }
    async buttonConfirmDeleteBrand() {
        await this.buttonConfirmDelete.click();
    }
  
    async deleteBrandByName(name) {
        const rowCount = await this.page.locator('table tbody tr').count();
        console.log('number of brand: '+rowCount)

        for (let i = 0; i < rowCount; i++) {
            const totalRow = this.page.locator('table tbody tr').nth(i).locator('td');
            const allTextintr = await totalRow.nth(2).allInnerTexts();
            if (allTextintr == name) {
                await totalRow.nth(4).locator('button.btn-shelf.ng-star-inserted').click();
                this.buttonDeleteBrand();
                this.buttonConfirmDeleteBrand();
                await expect(await totalRow.nth(2)).not.toContainText(name);
            }
            await expect(await totalRow.nth(2)).not.toContainText(name);
        }

    }
}
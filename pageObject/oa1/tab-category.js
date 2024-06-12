const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');


exports.TabCreategory = class TabCreategory {
    constructor(page) {
        this.page = page;
        this.tabCategory = page.getByRole('button', { name: 'หมวดหมู่' });
        this.addNewCategory = page.getByTestId('add-category');
        this.confirmCreate = page.getByTestId('category-create');
        this.expandLV2 = page.getByTestId('category-show');  //expand ระดับ2 ของ row 3
        this.addNewCategoryLV2 = page.getByTestId('add-category_lv1');
        this.fieldInputNameLV2th = page.getByTestId('category_lv1-name'); 
        this.fieldInputNameLV2en = page.getByTestId('category_lv1-nameEN');
        this.confirmCreateLV2 = page.getByTestId('category_lv1-create');
        this.expandLV3 = page.getByTestId('category_lv1-show').first();
        this.addNewCategoryLV3 = page.getByTestId('add-category_lv2');
        this.fieldInputNameLV3th = page.getByTestId('category_lv2-name');
        this.fieldInputNameLV3en = page.getByTestId('category_lv2-nameEN');
        this.confirmCreateLV3 = page.getByTestId('category_lv2-create');

        this.confirmDelete = page.getByRole('button', { name: 'ยืนยัน' });
        this.iconEditCategory = page.getByTestId('category-edit').first();
        this.inputNameTH =  page.getByTestId('category-name').first();
        this.inputNameEN =  page.getByTestId('category-nameEN').first();
    }

    async goToTabCategory(){
        await this.tabCategory.click();
    }

    async CreateNewCategory(){
        await this.page.waitForTimeout(1000);
        await this.addNewCategory.click();    
    }

    async fillInLastElement(nameThCategory1_2, nameEnCategory1_2){
        const allElements = await this.page.locator('//div[@class="d-flex flex-row"]').all();
            const elementCount = allElements.length;

            await this.page.getByTestId('category-name').nth(elementCount - 1).type(nameThCategory1_2);
            await this.page.getByTestId('category-nameEN').nth(elementCount - 1).type(nameEnCategory1_2);
    }

    async confirmToCreateCategory(){
        await this.confirmCreate.click();
        await this.page.waitForTimeout(2000);
    }

    async expandCategoryLV2(){
        const allElements1 = await this.page.locator('//div[@class="d-flex flex-row"]').all();
        const elementCount1 = allElements1.length;

        await this.expandLV2.nth(elementCount1 - 1).click();
        
    }

    async addCategoryLV2(){
        await this.page.waitForTimeout(1000);
        await this.addNewCategoryLV2.click();
    }

    async fillInNameLastElementLV2(nameThCategory2_2, nameEnCategory2_2){
        // const allElementsLV2 = await this.page.locator('//div[class="d-flex flex-row"]').all();          //กรณีต้องนับ element
        //     const elementCountLV2 = allElementsLV2.length; 

            await this.page.getByTestId('category_lv1-name').fill(nameThCategory2_2);
            await this.page.getByTestId('category_lv1-nameEN').fill(nameEnCategory2_2);
    }

    async confirmToCreateCategoryLV2(){
        await this.confirmCreateLV2.click();
        await this.page.waitForTimeout(2000);
    }

    async expandCategoryLV3(){ 
        await this.expandLV3.click();
    }

    async addCategoryLV3(){
        await this.page.waitForTimeout(1000);
        await this.addNewCategoryLV3.click();
    }

    async fillInNameLastElementLV3(nameThCategory3_2, nameEnCategory3_2){
        // const allElementsLV3 = await this.page.locator('//div[class="d-flex flex-row"]').all();
        //     const elementCountLV3 = allElementsLV3.length;

            await this.page.getByTestId('category_lv2-name').fill(nameThCategory3_2);
            await this.page.getByTestId('category_lv2-nameEN').fill(nameEnCategory3_2);
    }

    async confirmToCreateCategoryLV3(){
        await this.confirmCreateLV3.click();
        await this.page.waitForTimeout(2000);
    }

    async expand2(){
        await this.expandLV2.click();
        await this.page.waitForTimeout(2000);
    }
    async expand3(){
        await this.expandLV3.click();
        await this.page.waitForTimeout(1000);
    }
    async deleteFirstCategorylv3and2(){
        await this.page.getByTestId('category_lv2-delete').click();
        await expect(this.page.getByRole('heading', { name: 'ยืนยันการลบหมวดหมู่' })).toHaveText('ยืนยันการลบหมวดหมู่');
        await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
        await this.page.getByTestId('category_lv1-delete').click();
        await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
        await this.page.waitForTimeout(1000);
        // await this.page.getByTestId('category-delete').nth(2).click();
        // await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
    }
    async deleteCatByName(name) {
        const rowCount = await this.page.locator('app-landing app-category form div.ng-untouched.ng-pristine.ng-valid ').count();
        console.log(rowCount)
        for (let i = 1; i < rowCount; i++) {
            const catagoryTH = await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-category/div/div/form/div/div[1]/div[2]/div['+i+']/div/div/div/div[1]/input[2]').inputValue();
            if (catagoryTH == name) {
                await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-category/div/div/form/div/div[1]/div[2]/div['+i+']/div/div/div/div[2]/img[3]').click();
                await this.page.getByTestId('category_lv1-show').click();
                await this.deleteFirstCategorylv3and2();
                await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-category/div/div/form/div/div[1]/div[2]/div['+i+']/div/div/div/div[2]/img[2]').click();
                await this.page.getByRole('button', { name: 'ยืนยัน' }).click();

            }
        }
    }


    async clickIconDeleteCategoryRow2(){
        await this.iconBinRow2.click();
    }

    async deleteLastCategory(){
        const allElements = await this.page.locator('//div[@class="d-flex flex-row"]').all();
        const elementCount = allElements.length;

        await this.page.getByTestId('category-delete').nth(elementCount - 1).click();
    }

    async pressConfirmDelete(){
        await this.confirmDelete.click();
    }
    
    async clickEditNameCategory(){
        await this.iconEditCategory.click();
    }
    async editNameCategory(nameCategoryTH, nameCategoryEN){
        await this.inputNameTH.fill(nameCategoryTH);
        await this.inputNameEN.fill(nameCategoryEN);
    }
}
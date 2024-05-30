const { expect } = require("@playwright/test");

exports.CreateProduct = class CreateProduct {
    constructor(page) {
        this.page = page;
        this.tabProduct = page.getByRole('button', { name: 'สินค้า' })
        this.buttonCreateProduct = page.getByRole('link', { name: 'เพิ่มสินค้า' })
        this.fieldNameProductTH = page.getByTestId('name-product').getByPlaceholder('กรอกชื่อสินค้า')
        this.fieldNameProductEN =  page.getByTestId('name-en-product').getByPlaceholder('กรอกชื่อสินค้า')
        this.fieldNumberEAN = page.getByPlaceholder('กรอก EAN')
        this.selectBrand =  page.getByTestId('brand-id-product').getByRole('textbox')
      //   this.selectOption = page.getByRole('option', { name: 'สินค้า' })
        this.selectCategory1 =  page.getByText('อาหาร')
        this.selectCategory2 =  page.getByText('อาหารแห้ง')
        this.selectCategory3 =  page.getByText('บะหมี่กึ่งสำเร็จรูป')
        this.buttonSumbit = page.getByTestId('save-product')
        this.selectProduct = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-product-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/button[1]/img')
        this.deleteOptions =  page.getByTitle('Clear all')
        this.EBANFirstRow = page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-product-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]')
    }
    async CheckEBANFirstRow(a){
        await expect(this.EBANFirstRow).toContainText(a);
    }


    async chooseProduct(){
        await this.selectProduct.click();
    }

    async pressTabProduct(){
        await this.tabProduct.click();
    }

    async pressButtonCreateProduct(){
        await this.buttonCreateProduct.click();
    }

    async fillInNameProductTH(nameTH){
        await this.fieldNameProductTH.fill(nameTH);
    }

    async fillInNameProductEN(nameEN){
        await this.fieldNameProductEN.fill(nameEN);
    }
    async randomEBAN(length) {
        const characters = "0123456789";
        var result = '0'+"";
        for (let i = 1; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        console.log(result);
        return result;
    }

    async fillInNumberEAN(EBAN){
        // const EBAN = await this.randomEBAN(13);
        await this.fieldNumberEAN.fill(EBAN);
    }

    async chooseBrand(b){
        await this.selectBrand.click();
        await this.page.getByRole('option', { name: b }).click();
    }

    async selectImg() {
        await this.page.setInputFiles('input[type="file"]', 'data-test/test-picture-1.png')
      }

     async chooseCategory(a,b,c) {
      await this.page.getByText(a).click();
      await this.page.getByText(b).click();
      await this.page.getByText(c).click();
        
     }

     async chooseCategoryForEdit(){
        await this.page.getByText('น้ำดื่มใหม่')
     }
     
     async pressButtonSumbit() {
        await this.buttonSumbit.click();
     }

     async deleteOptionProduct() {
        await this.deleteOptions.click();
     }

     async deleteImg(){
        await this.page.locator('app-input-logo-image').getByRole('img').click();
        await this.page.getByRole('button', { name: 'ลบ' }).click();
     }

     async deleteProduct(){
        await this.page.getByTestId('delete-button').click();
        await this.page.getByRole('button', { name: 'ลบ' }).click();
     }

     async chooseProductOfToggleForClose(){
        await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-product-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/app-toggle-button/div').click()
        await this.page.getByRole('button', { name: 'ปิดการใช้งาน' }).click();   
     }

     async chooseTabDisable(){
        await this.page.getByText('ปิดการใช้งาน', { exact: true }).click();
     }

     async chooseProductofToggleForOpen() {
        await this.page.locator('//html/body/app-root/app-layout-main/div/div/div/app-landing/app-product-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[1]/td[6]/div/app-toggle-button/div').click()
     }

     async pressButtonCancle() {
        await this.page.getByTestId('cancel-product').click();
        await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
     }
    }
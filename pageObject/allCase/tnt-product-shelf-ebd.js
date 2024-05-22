const { expect } = require("@playwright/test");

exports.TNTEbdProductShelfPage = class TNTEbdProductShelfPage {
    constructor(page) {
        this.page = page;
        this.tabProductShelf = page.getByText("ชั้นวางสินค้า");
        this.buttonDelete = page.locator(`/html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-document/form/div[1]/div[2]/div/div/div/div/div/img`);
    }
    async gotoTabProductShelf() {
        await this.page.waitForTimeout(1000);
        await this.tabProductShelf.click();
    }
    async tabenable() {
        await this.page.locator(`(//div[@class='tab-section']//div)[1]`).click();
    }
    async tabdisable() {
        await this.page.locator(`(//div[@class='tab-section']//div)[2]`).click();
    }
    async editProductDetails() {
        await this.page.getByTestId('category-create').nth(0).click();
    }
    async editProductDetails2() {
        await this.page.getByTestId('category-create').nth(1).click();
    }
    async fillinUnitPrice(UnitPrice) {
        await this.page.getByPlaceholder('ราคาต่อหน่วย').fill(UnitPrice);
    }
    async fillinMinimumQuantity(Minimum) {
        await this.page.getByPlaceholder('จำนวนขั้นต่ำ').fill(Minimum);
    }
    async fillinMaximumQuantity(Maximum) {
        await this.page.getByPlaceholder('จำนวนสูงสุด').fill(Maximum);
    }
    async saveProductDetails() {
        await this.page.getByTestId('submit').click();
    }
    async cancelProductDetails() {
        await this.page.getByTestId('cancel').click();
    }
    async errormessageEditDetailProduct_UnitPrice(text) {
        await expect(this.page.locator(`//*[@id="mat-mdc-dialog-0"]/div/div/app-modal-action-shelf-management/div[2]/form/div[1]/app-input-price/div/div/div[2]`)).toHaveText(text)
    }
    async errormessageEditDetailProduct_MinimumQuantity(text) {
        await expect(this.page.locator(`//*[@id="mat-mdc-dialog-0"]/div/div/app-modal-action-shelf-management/div[2]/form/div[2]/app-input-max-min/div/div`)).toHaveText(text)
    }
    async errormessageEditDetailProduct_MaximumQuantity(text) {
        await expect(this.page.locator(`//*[@id="mat-mdc-dialog-0"]/div/div/app-modal-action-shelf-management/div[2]/form/div[3]/app-input-max-min/div/div`)).toHaveText(text)
    }
    async changeStatus_shelf(){
        await this.page.locator(`(//div[contains(@class,'form-check form-switch')])[1]`).click();
    }
    async confirmChangeStatus_shelf(){
        await this.page.locator(`//button[@data-cy='button-confirm']`).click();
    }
}
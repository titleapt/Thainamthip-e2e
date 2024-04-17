const { expect } = require('@playwright/test');

exports.TNTDashboardPage = class TNTDashboardPage {

    constructor(page) {
        this.page = page;
        this.button_add_stockist = page.getByText('เพิ่มร้านค้าส่ง');
        this.button_edit_stockist = page.locator(`//table[contains(@class,'mat-mdc-table mdc-data-table__table')]/tbody[1]/tr[1]/td[8]/div[1]/button[1]/img[1]`);
        this.tabdisable = page.locator(`(//div[@class='tab-section']//div)[2]`);
    }

    async gotoStockistPage() {
        await this.page.goto('https://tnt-admin-dev.odd.works/stockist');
        await expect(this.page).toHaveURL("https://tnt-admin-dev.odd.works/stockist");
    }

    async gotoStockistPageByAddBtn() {
        await this.button_add_stockist.click();
    }

    async gotoStockistPageByEditBtn() {
        await this.button_edit_stockist.click();
    }
    async gotoStockistPageEditByDisable(){
        await this.tabdisable.click();
    }
    
}
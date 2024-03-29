import expect from '@playwright/test';

exports.AddingStockistPage = class AddingStockistPage {
    constructor(page) {
        this.page = page;
        this.stockistInfo = page.getByRole('button', { name: 'ข้อมูลร้านค้าส่ง' }).click();
    }
}
const { expect } = require('@playwright/test');

exports.DashboardPage = class DashboardPage {
    constructor(page) {
        this.page = page;
        this.AddingStockistButton = page.getByRole('button', { name: 'เพิ่มร้านค้าส่ง' }).click();
    }

    async gotoAddingStockistPage() {
        await expect(this.AddingStockistButton).toBeVisible();
    }
}

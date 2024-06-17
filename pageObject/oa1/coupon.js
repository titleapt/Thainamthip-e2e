const { expect } = require("@playwright/test");

exports.CouponPage = class CouponPage {
    constructor(page) {
        this.page = page;
        this.couponTab = page.getByText('คูปอง', { exact: true })
        this.addCoupon = page.getByRole('link', { name: 'เพิ่มคูปอง' });
        this.fieldIdCoupon = page.getByPlaceholder('กรอกรหัสคูปอง')
        this.fieldMinimumOrder = page.locator('app-input-percent').getByPlaceholder('กรอกจำนวน')

        this.radioPercent = page.getByLabel('เปอร์เซ็นต์')
        this.fieldDiscountPercent = page.locator(`(//input[@type='number'])[2]`)
        this.fieldDiscountPercentMaxBath = page.locator(`(//input[@type='number'])[3]`)
        this.radioCurrency = page.getByLabel('บาท(หน่วย)')
        this.fieldDiscountBath = page.locator('app-input-percent').filter({ hasText: 'ส่วนลด*฿' }).getByRole('spinbutton')

        this.fieldStartDate = page.locator('div').filter({ hasText: /^ช่วงเวลาที่เปิดใช้งาน\*$/ }).getByRole('button')
        this.selectMonth = page.getByLabel('Select month')
        this.selectYear = page.getByLabel('Select year')
        this.fieldStartHR = page.getByTestId('startHours').getByRole('combobox');
        this.fieldStartMin = page.getByTestId('startMin').getByRole('combobox');
        this.fieldEndDate = page.getByPlaceholder('YYYY-MM-DD').nth(1)
        this.fieldEndHR = page.getByTestId('endHours').getByRole('combobox');
        this.fieldEndMin = page.getByTestId('endMin').getByRole('combobox');
        this.fieldNumberOfUse = page.locator('id=quotaPerRetailer');
        this.fieldQuotaLimit = page.locator('id=quotaLimit');

        this.radioAllRetailer = page.locator('id=radio-rtl-all-store');
        this.radioExceptStore = page.locator('id=radio-rtl-except-store');
        this.radioSpecificStore = page.locator('id=radio-rtl-specific-store');
        this.uploadfileStore = page.locator(`/html/body/app-root/app-layout-main/div/div/div/app-create/form/div[4]/div[1]/div/div[2]/div[1]/div/div`);

        this.radioAllProduct = page.locator('id=radio-product-all-store');
        this.radioExcepctProduct = page.locator('id=radio-product-except-store');
        this.radioSpecificProduct = page.locator('id=radio-product-specific-store');
        this.uploadfileProduct = page.locator(`/html/body/app-root/app-layout-main/div/div/div/app-create/form/div[4]/div[2]/div/div[2]/div[1]/div/div`);

        this.buttonSubmit = page.getByTestId('submit-button');
        this.buttonCancel = page.getByTestId('cancel-button');
        this.buttonConfirmCancel = page.getByRole('button', { name: 'ยืนยัน' })

        this.fieldSearch = page.getByPlaceholder('ค้นหา')
        this.tabOpen = page.getByText('เปิดการใช้งาน')
        this.tabClose = page.getByText('ปิดการใช้งาน')
        this.tabAll = page.getByText('ท้ังหมด')

    }
    async gotoTabCoupon() {
        await this.couponTab.click();
    }
    async addNewCoupon() {
        await this.addCoupon.click();
    }
    async chooseCouponEditByStatus(status) {
        const rowCount = await this.page.locator('table tbody tr');
        console.log(rowCount)

        for (let i = 0; i < 10; i++) {
            const totalRow = this.page.locator('table tbody tr').nth(i).locator('td');
            const allTextintr = await totalRow.nth(5).allInnerTexts();
            console.log(allTextintr)
            if (allTextintr == status) {
                await totalRow.nth(6).locator('button.btn-shelf.ng-star-inserted').click();
                break;
            }

        }
       
    }
    async chooseCouponEditByID(id) {
        const rowCount = await this.page.locator('table tbody tr');
        console.log(rowCount)

        for (let i = 0; i < 10; i++) {
            const totalRow = this.page.locator('table tbody tr').nth(i).locator('td');
            const allTextintr = await totalRow.nth(0).allInnerTexts();
            console.log(allTextintr)
            if (allTextintr == id) {
                await totalRow.nth(6).locator('button.btn-shelf.ng-star-inserted').click();
                break;
            }

        }
       
    }
    async fillIdCoupon(nameCoupon) {
        await this.fieldIdCoupon.fill(nameCoupon);
    }
    async fillMinimumOrder(numberMinimumOrder) {
        await this.fieldMinimumOrder.fill(numberMinimumOrder)
    }
    async selectRadioPercent() {
        await this.radioPercent.click();
    }
    async fillDiscountPercent(percent) {
        await this.fieldDiscountPercent.fill(percent);
    }
    async fillDiscountPercentMaxBath(percentMax) {
        await this.fieldDiscountPercentMaxBath.fill(percentMax);
    }
    async selectRadioCerrency() {
        await this.radioCurrency.click();
    }
    async fillDiscountBath(bath) {
        await this.fieldDiscountBath.fill(bath);
    }
    async selectStartDate() {
        await this.page.waitForTimeout(1000);
        await this.fieldStartDate.click();
    }
    async fillMonth(month) {
        await this.selectMonth.selectOption(month);
    }
    async fillYear(year) {
        await this.selectYear.selectOption(year);
    }
    async fillDate(date) {
        await this.page.getByText(date).click();
    }
    async fillStartHr(startHr) {
        await this.fieldStartHR.click();
        await this.page.getByRole('option', { name: startHr }).click()
    }
    async fillStartMin(startMin) {
        await this.fieldStartMin.click();
        await this.page.getByRole('option', { name: startMin }).click()
    }
    async selectEndDate() {
        await this.fieldEndDate.click();
    }
    async fillEndHr(endHr) {
        await this.fieldEndHR.click();
        await this.page.getByRole('option', { name: endHr }).click()
    }
    async fillEndMin(endMin) {
        await this.fieldEndMin.click();
        await this.page.getByRole('option', { name: endMin }).click()
    }
    async fillNumberOfUse(numberOfUse) {
        await this.fieldNumberOfUse.fill(numberOfUse);
    }
    async fillQuotaLimit(quotaLimit) {
        await this.fieldQuotaLimit.fill(quotaLimit);
    }

    async selectRadioAllRetailer() {
        await this.radioAllRetailer.click();
    }
    async selectRadioExceptStore() {
        await this.radioExceptStore.click();
    }
    async selectRadioSpecificStore() {
        await this.radioSpecificStore.click();
    }

    async selectRadioAllProduct() {
        await this.radioAllProduct.click();
    }
    async selectRadioExcepctProduct() {
        await this.radioExcepctProduct.click();
    }
    async selectRadioSpecificProduct() {
        await this.radioSpecificProduct.click();
    }
    async pressSubmit() {
        await this.buttonSubmit.click();
    }
    async pressCancel() {
        await this.buttonCancel.click();
    }
    async pressConfirmCancel(){
        await this.buttonConfirmCancel.click();
    }
    async clickToggle(){
        await this.page.locator("//div[contains(@class,'form-check form-switch')]");
    }
    async fillInSearch(search) {
        await this.fieldSearch.fill(search);
    }
    async clearSearch() {
        await this.fieldSearch.clear();
    }
}

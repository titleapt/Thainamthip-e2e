const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { parse } = require('path');


exports.TNTCreateRetail = class TNTCreateRetailer {
    constructor(page) {
        this.page = page;
        // this.textTitlePageName = page.getByText('รายละเอียดร้านค้าปลีก');

        this.addReTH = page.getByRole('link', { name: 'เพิ่มร้านค้าปลีก' });
        this.addReEN = page.getByRole('link', { name: 'Add Retailer' });
        // this.statusBar = page.locator('id=status');
        this.statusBar = page.getByTestId('status').getByRole('combobox');

        this.statusSeEN = page.getByRole('option', { name: 'Pending' });
        this.statusSeTH = page.getByRole('option', { name: 'รอดำเนินการ / ดราฟท์' });

        this.shopNameTH = page.getByPlaceholder('กรอกชื่อร้านค้า');
        this.firstNameTH = page.locator('id=firstName');
        this.lastNameTH = page.getByPlaceholder('กรอกนามสกุล');
        this.idTaxTH = page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร');
        this.moblieTH = page.locator('id=mobilePhoneNumber');
        this.moblieSecTH = page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือสำรอง');
        this.emailTH = page.getByPlaceholder('กรอกอีเมล');


        this.shopNameEN = page.getByPlaceholder('Enter store name');
        this.firstNameEN = page.getByPlaceholder('Enter first name');
        this.lastNameEN = page.getByPlaceholder('Enter last name');
        this.idTaxEN = page.getByPlaceholder('Enter Tax ID');
        this.moblieEN = page.getByPlaceholder('Enter mobile phone no.');
        this.moblieSecEN = page.getByPlaceholder('Enter second mobile phone no.');
        this.emailEN = page.getByPlaceholder('Enter email');

        this.dropShop = page.getByTestId('customerTypeId').getByRole('combobox');
        this.shopSelect = page.getByRole('option', { name: 'TT-DS', exact: true });
        this.dorpType = page.getByTestId('storeTypeId').getByRole('combobox');
 
        this.typeSelect = page.getByRole('option', { name: 'ร้านเบ็ดเตล็ด' });
        // this.typeSelect = page.locator(`//*[@id="ab1bd42f8aff-0"]`);

        this.startH = page.getByTestId('startHours').getByRole('combobox');
        this.startHour = page.getByText('05');
        this.startM = page.getByTestId('startMin').getByRole('combobox');
        this.startMin = page.getByRole('option', { name: '05' });

        this.day1 = page.getByText('Tue');
        this.day2 = page.getByText('Wed');

        this.dropPoCodeEN = page.getByTestId('postCode').getByPlaceholder('Enter post code');
        this.sePoCodeEN = page.locator('//*[@id="postCode"]');

        this.checkAddress = page.getByTestId('isUseAddress');
        //*[@id="billingPostCode"]
        this.checkPoCode = page.locator('//*[@id="billingPostCode"]');

        // this.checkA = page.getByTestId('billingSubdistrict').getByRole('textbox');



    }

    async gotoCreateRePage() {
        // await this.addReTH.click();
        await this.addReTH.click();



        // await this.AA.click();
    }


    async fillAllStatus() {

        await this.statusBar.click();
        await this.statusSeTH.click();
        await this.shopNameTH.fill('Aurara');
        await this.firstNameTH.fill('anna');
        await this.lastNameTH.fill('macro');
        await this.idTaxTH.fill('1-2221-21212-22-22');
        await this.moblieTH.fill('0898989892');
        await this.moblieSecTH.fill('0898989898');
        await this.emailTH.fill('test1@gmail.com');
        //ประเภทลูกค้า
        await this.dropShop.click( { timeout: 30000 });
        await this.shopSelect.click();
        //Dropdown ประเภทร้านค้า
        await this.page.getByTestId('storeTypeId').getByRole('combobox').click();
        await this.page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
        await this.page.getByTestId('storeTypeId').getByRole('textbox').click();
        await this.page.getByRole('option', { name: 'ร้านเบ็ดเตล็ด' }).click();


        // await this.startH.click();
        // await this.startHour.click();
        // await this.startM.click();
        // await this.startMin.click();

        // await this.day1.click();
        // await this.day2.click();

        // await this.dropPoCodeEN.click();
        await this.page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์').click();
        await this.page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์').fill('74110');
        await this.page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์').press('Enter');
        await this.page.getByTestId('subdistrict').getByRole('combobox').click();
        await this.page.getByText('ที่อยู่สำหรับออกเอกสารทางการเงิน').click();
        await this.page.getByTestId('subdistrict').getByRole('combobox').click();
        await this.page.getByRole('option', { name: 'ตลาดกระทุ่มแบน' }).click();
        await this.page.getByTestId('address').getByPlaceholder('กรอกที่อยู่').fill('34/2');
        await this.page.getByTestId('isUseAddress').check();

        


        // await this.sePoCodeEN.fill('74110');
        // await this.checkAddress.check();// Adjust selector as needed
        // await this.checkPoCode.toBeVisible();
        // const value = await this.page.evaluate(() => {
        //     const field = document.querySelector(this.checkPoCode); // Adjust selector as needed
        //     return parseFloat(field.value); // Parse to float
        // });

        // expect(value).toBe('74110'); // Assert the entered number
    





    //TH
    // await this.statusBar.click;
    // await this.statusSeTH.click();
    // await this.shopNameTH.fill('Aurara');
    // await this.firstNameTH.fill('anna');
    // await this.lastNameTH.fill('macro');
    // await this.idTaxTH.fill('1-2221-21212-22-22');
    // await this.moblieTH.fill('09464636666')
    // await this.moblieSecTH.fill('09464636666')
    // await this.emailTH.fill('cakeTH@gmail.com')





    // await page.getByTestId('storeTypeId').getByRole('textbox').click();
    // await page.getByText('ร้านเบ็ดเตล็ด').click();
    // await page.getByTestId('startHours').getByRole('combobox').click();
    // await page.getByRole('option', { name: '01' }).click();
    // await page.getByTestId('startMin').locator('span').first().click();
    // await page.getByText('00').click();
    // await page.getByTestId('endHours').getByRole('combobox').click();
    // await page.getByText('03').click();
    // await page.getByTestId('endMin').getByRole('combobox').click();
    // await page.getByTestId('endMin').getByText('00').click();
    // await page.getByText('Tue').click();
    // await page.getByText('Wed').click();
    // await page.getByText('Thu').click();
    // await page.getByText('Fri').click();
    // await page.getByText('Sat').click();


}
}


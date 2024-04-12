const { time } = require("console");
const { expect } = require("playwright/test");

exports.eRDrejectTab = class eRDrejectTab {
    constructor (page) {
        this.page = page;

        this.RejectTabEN = page.getByText('Rejected');
        this.buttonRejectTabEN = page.getByText('Rejected');
        this.StatusEN = page.getByRole('option', { name: 'Confirmed' });
        this.RemarkEN = page.getByPlaceholder('Remark');
        this.NameEN = page.getByPlaceholder('Enter store name');
        this.FirstNameEN = page.getByTestId('firstName').getByPlaceholder('Enter store name');


        this.RejectTabTH = page.getByText('ถูกปฏิเสธ');
        this.buttonRejectTabTH = page.getByText('ถูกปฏิเสธ');
        this.StatusTH = page.getByRole('option', { name: 'อนุมัติ' });
        this.RemarkTH = page.getByPlaceholder('แสดงความคิดเห็น');
        this.NameTH = page.getByPlaceholder('กรอกชื่อร้านค้า');
        this.FirstNameTH = page.getByTestId('firstName').getByPlaceholder('กรอกชื่อ'); 

    }

    async gotoRejectTab() {
        await this.page.RejectTabTH;
        await this.buttonRejectTabTH.click();

        // await this.page.RejectTabEN;
        // await this.buttonRejectTabEN.click();
    
    }

    async gotoRow() {
        await this.page.locator('xpath=/html/body/app-root/app-layout-main/div/div/div/app-list/div[2]/div[2]/app-datatable/div[1]/table/tbody/tr[8]/td[6]/div/button[1]').click();
    }
    
    async gotoChangeStatus() {
        
        await this.page.getByTestId('status').getByRole('combobox').click();
        await this.StatusTH.click();
        await this.page.getByTestId('approveCategory').getByRole('textbox').click();
        await this.page.getByText('เอกสารที่อัปโหลดหายไป').click();
    
    
    }
    async gotoWriteRemark(){
        await this.RemarkTH.click();
        await this.RemarkTH.fill('test');
        await this.page.getByTestId('Approved').click();

    }
    
    async gotoEditCustomeInformation() {
        await this.NameTH.click();  
        await this.NameTH.fill('สบายดี');
        await this.page.getByTestId('firstName').getByPlaceholder('กรอกชื่อ').click();
        await this.page.getByTestId('firstName').getByPlaceholder('กรอกชื่อ').fill('นัน');
        await this.page.getByPlaceholder('กรอกนามสกุล').click();
        await this.page.getByPlaceholder('กรอกนามสกุล').fill('กันนา');
        await this.page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').click();
        await this.page.getByPlaceholder('กรอกเลขประจำตัวผู้เสียภาษีอากร').fill('1-1111-11111-119');
        await this.page.getByTestId('mobilePhoneNumber').getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').click();
        await this.page.getByTestId('mobilePhoneNumber').getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือ').fill('091-2345678');
        await this.page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือสำรอง').click();
        await this.page.getByPlaceholder('กรอกหมายเลขโทรศัพท์มือถือสำรอง').fill('091-3456678');
        await this.page.getByPlaceholder('กรอกอีเมล').click();
        await this.page.getByPlaceholder('กรอกอีเมล').fill('test@test.com');

    }

    async gotoEditStoreInformation() {
        await this.page.getByTestId('customerTypeId').getByRole('textbox').click();
        await this.page.getByTestId('customerTypeId').getByRole('option', { name: 'TT-DS' , exact: true }).click();
        // await this.page.getByTestId('storeTypeId').getByRole('combobox').click();
        await this.page.locator('#store-info').getByText('ข้อมูลร้านค้า').click();
        await this.page.getByTestId('storeTypeId').getByRole('textbox').click();
        await this.page.getByRole('option', { name: 'ร้านอาหาร', exact: true }).click();
  
        // await this.page.getByTestId('storeTypeId').getByRole('combobox').click();
        // await this.page.getByRole('option', { name: 'ร้านเบ็ดเตล็ด' }).click();
        await this.page.getByTestId('startHours').locator('span').first().click();
        await this.page.getByRole('option', { name: '03' }).click();
        await this.page.getByTestId('startMin').locator('div').filter({ hasText: 'นาที' }).nth(1).click();
        await this.page.getByRole('option', { name: '00' }).click();
        await this.page.getByTestId('endHours').locator('span').first().click();
        await this.page.getByRole('option', { name: '19' }).click();
        await this.page.getByTestId('endMin').locator('span').first().click();
        await this.page.getByRole('option', { name: '00' }).click();
        await this.page.getByText('จ', { exact: true }).click();
        await this.page.getByText('อ', { exact: true }).click();
        await this.page.getByText('พ', { exact: true }).click();
        await this.page.getByText('พฤ', { exact: true }).click();
        await this.page.getByText('ศ', { exact: true }).click();
    }

    async gotoEditAddress() {

        await this.page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์').click();
        await this.page.getByTestId('postCode').getByPlaceholder('กรอกรหัสไปรษณีย์').fill('20000');
        await this.page.getByTestId('subdistrict').getByText('ตำบล *').click();
        await this.page.getByTestId('subdistrict').getByRole('textbox').click();
        await this.page.getByTestId('subdistrict').getByRole('option', { name: 'บ้านโขด' }).click();
        await this.page.getByTestId('address').getByPlaceholder('กรอกที่อยู่').click();
        await this.page.getByTestId('address').getByPlaceholder('กรอกที่อยู่').fill('34/1');
        await this.page.getByText('ใช้ที่อยู่เดียวกันกับที่อยู่จัดส่ง').click();
        await this.page.locator('form div').filter({ hasText: 'ใช้ที่อยู่เดียวกันกับที่อยู่จัดส่ง' }).nth(3).click();
        await this.page.getByTestId('isUseAddress').check();

    }

    async gotoEditanotherAddress () {
        await this.page.getByTestId('isUseAddress').uncheck();
        await this.page.getByTestId('billingPostCode').getByPlaceholder('กรอกรหัสไปรษณีย์').click();
        await this.page.getByTestId('billingPostCode').getByPlaceholder('กรอกรหัสไปรษณีย์').fill('30000');
        await this.page.getByTestId('billingSubdistrict').getByText('ตำบล *').click();
        await this.page.getByTestId('billingSubdistrict').getByRole('combobox').click();
        await this.page.getByTestId('billingSubdistrict').getByRole('option', { name: 'มะเริง' }).click();
        await this.page.getByTestId('billingAddress').getByPlaceholder('กรอกที่อยู่').click();
        await this.page.getByTestId('billingAddress').getByPlaceholder('กรอกที่อยู่').fill('123');
    }
    async gotoSubmit(){
        await this.page.getByTestId('submit').click();
    }

}
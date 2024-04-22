exports.LoginPageAura = class LoginPageAura {
    constructor(page) {
        this.page = page;
        this.buttonRetailer = page.getByRole('button', { name: 'notFound ร้านค้าปลีก ค้นหาและทำการสั่งซื้อสินค้าที่คุณต้องการ' })
        this.fieldPhoneNumber = page.getByLabel('หมายเลขโทรศัพท์มือถือ*')
        this.fieldPasswordAura = page.getByRole('textbox', { name: 'รหัสผ่าน' })
        this.buttonNext =  page.getByRole('button', { name: 'ถัดไป' })
    }

    async pressButtonRetailer(){
        await this.buttonRetailer.click();
    } 

    async inputFieldPhonenumber(){
        await this.fieldPhoneNumber.fill("0642361671")
    }

    async inputFieldPasswordAura(){
        await this.fieldPasswordAura.fill("Ink1212312121")
    }

    async pressButtonNext(){
        await this.buttonNext.click();
    }

}


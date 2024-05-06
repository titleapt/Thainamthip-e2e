exports.LoginPageAura = class LoginPageAura {
    constructor(page) {
        this.page = page;
        this.buttonRetailer = page.getByRole('button', { name: 'notFound ร้านค้าปลีก ค้นหาและทำการสั่งซื้อสินค้าที่คุณต้องการ' })
        this.fieldPhoneNumber = page.getByLabel('หมายเลขโทรศัพท์มือถือ*')
        this.fieldPasswordAura = page.getByRole('textbox', { name: 'รหัสผ่าน' })
        this.buttonNext =  page.getByRole('button', { name: 'ถัดไป' })
    }
    async fetchOTP(msisdn) {
        const url = "https://admin.aura-dev.site/api/sms"; // Replace with actual API endpoint

        try {
            const response = await fetch(url);
            const data = await response.json();
            const messageObj = data.find((obj) => obj.msisdn === msisdn);
            if (messageObj) {
                const pattern = new RegExp(`Your OTP is (\\d+)\\s*\\n\\s*`, "m");
                const match = pattern.exec(messageObj.message);
                if (match) {
                    return match[1];
                } else {
                    return "Regex failed to match, check message format and regex.";
                }
            } else {
                return "No message found for this msisdn.";
            }
        } catch (error) {
            console.error("Error fetching OTP:", error);
            throw error;
        }
    }

    async fillOTP(otp) {
        if (!otp.match(/^\d+$/)) {
            console.error("Invalid OTP format. Please check the message or regex.");
            return;
        }

        const digits = otp.split("");

        for (let i = 0; i < digits.length && i < 6; i++) {
            await this.page.locator(`#otp${i + 1}`).fill(digits[i]);
        }
    }

    async fillOTPByNum(msisdn) {
        const otp = await this.fetchOTP(msisdn);
        console.log("OTP:", otp);
        await this.fillOTP(otp);
    }
    async randomPhoneNumber(length) {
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


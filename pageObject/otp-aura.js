const { expect } = require("@playwright/test");

exports.FetchOTPAndFill = class FetchOTPAndFill {
    constructor(page) {
        this.page = page;
    }

    async fetchOTP(msisdn) {
        const url = "https://tnt-api-dev.odd.works/sms"; // Replace with actual API endpoint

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
        let result = "";
        for (let i = 1; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        // console.log('0'+result);
        return '0'+result;
    }
  
};

const { expect } = require("@playwright/test");

exports.TNTErrormessage = class TNTErrormessage {
    constructor(page) {
        this.page = page
    }


    async errormessageInformation(text) {
        await expect(this.page.getByText(text)).toBeVisible();
    }

    async errormessageShopAddres(text) {
        await expect(this.page.getByText(text)).toBeVisible();
    }
}
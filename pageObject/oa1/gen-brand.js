exports.GenBrand = class GenBrand {

    async randomBrandNumberTH(length) {
        const characters = "0123456789";
        var result = "";
        for (let i = 0; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        console.log("gen brand:"+result)
        return "แฟนต้า"+result+"-e2e";
    }
    async randomBrandNumberEN(length) {
        const characters = "0123456789";
        var result = "";
        for (let i = 0; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        return "Brand"+result+"[automate]";
    }
}
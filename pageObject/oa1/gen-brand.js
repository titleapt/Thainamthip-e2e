exports.GenBrand = class GenBrand {

    async randomBrandNumber(length) {
        const characters = "0123456789";
        var result = "";
        for (let i = 0; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        return result;
    }
}
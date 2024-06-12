exports.GenCatagory = class Gencatagory {

    async randomNumberCat(length) {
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

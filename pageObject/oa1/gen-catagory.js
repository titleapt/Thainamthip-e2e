exports.GenCatagory = class Gencatagory {

    async randomNumberTH(length) {
        const characters = "0123456789";
        var result = "";
        for (let i = 0; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        console.log(result);
        return "หมวดหมู่ที่"+result+"-อัตโนมัติ";
    }
    async randomNumberEN(length) {
        const characters = "0123456789";
        var result = "";
        for (let i = 0; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
        console.log(result);
        return "Catagory"+result+"-automate";
    }
}

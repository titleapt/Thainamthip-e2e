const { test } = require("@playwright/test");
const { CouponPage } = require("../../../pageObject/oa1/coupon");
const { TNTLoginPage } = require("../../../pageObject/tnt-login-page");
const { users } = require("../../../data-test/data.json");
//case success
test.describe("ผู้ใช้ต้องการใช้งานที่แท็ปคูปอง", async () => {
test("ผู้ใช้ต้องการใช้งานที่แท็ปคูปอง", async ({page}) => {
    await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
        const LoginPage = new TNTLoginPage(page);
        await LoginPage.gotoLoginAdminPage();
        await LoginPage.loginAdminPage(
          users.adminOA1.username,
          users.adminOA1.password
        );
      });
    
      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็น ► กำหนดสิทธิ์การใช้งานร้านค้าปลีกเป็นทั้งหมด ► กำหนดสิทธิ์ผลิตภัณฑ์ที่เข้าร่วมเป็นทั้งหมด", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST1");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นทั้งหมด ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นทั้งหมด", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST2");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็น ► กำหนดสิทธิ์การใช้งานร้านค้าปลีกเป็นทั้งหมด ► กำหนดสิทธิ์ผลิตภัณฑ์ที่เข้าร่วมเป็นยกเว้นผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST3");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioExcepctProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็น ► กำหนดสิทธิ์การใช้งานร้านค้าปลีกเป็นทั้งหมด ► กำหนดสิทธิ์ผลิตภัณฑ์ที่เข้าร่วมเป็นเฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST4");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็น ► กำหนดสิทธิ์การใช้งานร้านค้าปลีกเป็นยกเว้นร้านค้า ► กำหนดสิทธิ์ผลิตภัณฑ์ที่เข้าร่วมเป็นทั้งหมด", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST5");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioExceptStore();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็นต์ ► กำหนดสิทธิ์การใช้งานร้านค้าปลีกเป็นเฉพาะร้านค้า ► กำหนดสิทธิ์ผลิตภัณฑ์ที่เข้าร่วมเป็นทั้งหมด", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST6");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioSpecificStore();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นทั้งหมด ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นยกเว้นผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST7");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioExceptStore();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นทั้งหมด ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้เฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST8");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioAllRetailer();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นยกเว้นร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นทั้งหมด", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST9");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioExceptStore();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นเฉพาะร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นทั้งหมด", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST10");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioSpecificStore();
        await coupon.selectRadioAllProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็น ► กำหนดสิทธิ์การใช้งานร้านค้าปลีกเป็นยกเว้นร้านค้า ► กำหนดสิทธิ์ผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้เฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST11");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioExceptStore();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็นต์ ► กำหนดสิทธิ์การใช้งานของร้านค้าปลีกเป็นเฉพาะร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้เฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST12");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioSpecificStore();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นยกเว้นร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นยกเว้นผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST13");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioExceptStore();
        await coupon.selectRadioExcepctProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นเฉพาะร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้เฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST14");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioSpecificStore();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นเปอร์เซ็นต์ ► กำหนดสิทธิ์การใช้งานของร้านค้าปลีกเป็นยกเว้นร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้เฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST15");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioExceptStore();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการเป็นเปอร์เซ็นต์ ► กำหนดสิทธิ์การใช้งานของร้านค้าปลีกเป็นเฉพาะร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นยกเว็นผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST16");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioPercent();
        await coupon.fillDiscountPercent("10");
        await coupon.fillDiscountPercentMaxBath("1000");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioSpecificStore();
        await coupon.selectRadioExcepctProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานของร้านค้าปลีกเป็นยกเว้นร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้เฉพาะผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST17");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioExceptStore();
        await coupon.selectRadioSpecificProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปองโดย ► อัตราการลดเป็นหน่วย ► กำหนดสิทธิ์การใช้งานร้านค้าเป็นเฉพาะร้านค้า ► กำหนดผลิตภัณฑ์ที่เข้าร่วมเป็นใช้ได้ยกเว้นผลิตภัณฑ์", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST18");
        await coupon.fillMinimumOrder("3");
        await coupon.selectRadioCerrency();
        await coupon.fillDiscountBath("10");
        await coupon.selectStartDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillStartHr("03");
        await coupon.fillStartMin("09");
        await coupon.selectEndDate();
        await coupon.fillMonth("7");
        await coupon.fillYear("2025");
        await coupon.fillDate("13");
        await coupon.fillEndHr("02");
        await coupon.fillEndMin("05");
        await coupon.fillNumberOfUse("5");
        await coupon.fillQuotaLimit("10");
        await coupon.selectRadioSpecificStore();
        await coupon.selectRadioExcepctProduct();
        await coupon.pressSubmit();

      });

      await test.step("กรณีเพิ่มคูปอง และกดยกเลิก", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.pressCancel();

      });

      await test.step("กรณีเพิ่มคูปอง โดยกรอกรหัสคูปอง และกดยกเลิก", async () => {
        const coupon = new CouponPage(page);

        await coupon.gotoTabCoupon();
        await coupon.addNewCoupon();
        await coupon.fillIdCoupon("TEST18");
        await coupon.pressCancel();
        await coupon.pressConfirmCancel();

      });
  
})

});

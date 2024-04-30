const { test, expect, beforeEach, afterEach } = require("@playwright/test");
const { TNTLoginPage } = require("../pageObject/tnt-login-page");
const { users } = require("../data-test/data.json");
const { StatusPending } = require("../pageObject/tap-pending");

const testData = {
  storeName: "มีขนม",
  name: "อิ้งอิ้ง",
  surname: "อิ้งอิ้งอิ้ง",
  color: "GRAPHITE",
  taxNumber: "1234321234567",
  mobileNo: "0678795745",
  secondMobile: "0652361671",
  email: "ink@odds.team",
  postCode: "10900",
  subdistrict: "10900",
  address: "19/88",
  taxNumberIsFailed: "123432",
  mobileNoIsFailed: "06787957",
};

test.describe("Role ERD ต้องการแก้ไขข้อมูลแท็ปรอดำเนินการ", async () => {
  beforeEach(async ({ page }) => {
    const erdLogin = new TNTLoginPage(page);
    await erdLogin.gotoLoginPage();
    await erdLogin.selectLanguageTH();
    await erdLogin.loginRoleERD(
      users.adminERD.username,
      users.adminERD.password
    );
  });

  afterEach(async ({ page }) => {
    const editPending = new StatusPending(page);
    await editPending.buttonLogout();
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยไม่เปลี่ยนสถานะ และกดบันทึก", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.addStore();
      await editPending.chooseIds();
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumber);
      await editPending.editMobileNo(testData.mobileNo);
      await editPending.editSecondMobile(testData.secondMobile);
      await editPending.editMail(testData.email);
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลร้านค้า", async () => {
      await editPending.editSelectFieldCustomerType();
      await editPending.inputFieldCustomerType1();
      await editPending.editSelectFieldStoreType();
      await editPending.inputFieldStoreType1();
      await editPending.editSelectFieldStarHours();
      await editPending.inputFieldStarHours();
      await editPending.editSelectFieldStarMin();
      await editPending.inputFieldStarMin();
      await editPending.editSelectFieldEndHours();
      await editPending.inputFieldEndHours();
      await editPending.editSelectFieldEndMin();
      await editPending.inputFieldEndMin1();
      await editPending.editSelectFieldDayOpen1();
      await editPending.editSelectFieldDayOpen2();
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อที่อยู่สำหรับการจัดส่ง", async () => {
      await editPending.editFieldPostCode(testData.postCode);
      await editPending.editSelectFieldSubdistrict();
      await editPending.inputFieldSubdistrict();
      await editPending.editFieldAddress(testData.address);
      await editPending.editCheckBlockAddress();
      await editPending.clickButton();
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นอนุมัติ", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อสถานะ", async () => {
      await editPending.chooseIds();
      await editPending.selectStatusApprove();
      await editPending.clickButton();
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยไม่เปลี่ยนสถานะ และกดยกเลิก", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.addStore();
      await editPending.chooseIds();
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumber);
      await editPending.editMobileNo(testData.mobileNo);
      await editPending.editSecondMobile(testData.secondMobile);
      await editPending.editMail(testData.email);
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลร้านค้า", async () => {
      await editPending.editSelectFieldCustomerType();
      await editPending.inputFieldCustomerType2();
      await editPending.editSelectFieldStoreType();
      await editPending.inputFieldStoreType2();
      await editPending.editSelectFieldDayOpen1();
      await editPending.editSelectFieldDayOpen2();
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อที่อยู่สำหรับการจัดส่ง", async () => {
      await editPending.editFieldPostCode(testData.postCode);
      await editPending.editSelectFieldSubdistrict();
      await editPending.inputFieldSubdistrict();
      await editPending.editFieldAddress(testData.address);
      await editPending.editCheckBlockAddress();
      await editPending.buttonCancel();
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นอนุมัติ และกรอกข้อมูลไม่ครบ", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("เลือกสถานะเป็น อนุมัติ", async () => {
      await editPending.chooseIds();
      await editPending.selectStatusApprove();
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ เฉพาะหัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumber);
      await editPending.editMobileNo(testData.mobileNo);
      await editPending.editSecondMobile(testData.secondMobile);
      await editPending.editMail(testData.email);
      await editPending.clickButton();
      await expect(
        page.locator(
          "//html/body/app-root/app-layout-main/div/div/div/app-update/app-form/app-form-detail/form/div[3]/div[2]/div[1]/div[1]/app-select/div/div"
        )
      ).toHaveText("กรุณากรอกข้อมูล");
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นปฏิเสธ", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("เลือกสถานะเป็น ปฏิเสธ", async () => {
      await editPending.chooseIds();
      await editPending.selectStatusReject();
      await editPending.popupReject();
      await editPending.clickButton();
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นปฏิเสธ และไม่เลือกแรงจูงใจ", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("เลือกสถานะเป็น ปฏิเสธ", async () => {
      await editPending.chooseIds();
      await editPending.selectStatusReject();
    });
    await test.step("ไม่เลือกแรงจูงใจ", async () => {
      await editPending.notChooseSubRejectCategory();
      await expect(
        page.getByTestId("subRejectCategory").getByText("กรุณากรอกข้อมูล")
      ).toHaveText("กรุณากรอกข้อมูล");
      await editPending.buttonCancelReject();
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นปฏิเสธ และกรอกแต่แสดงความคิดเห็น", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("เลือกสถานะเป็น ปฏิเสธ", async () => {
      await editPending.chooseIds();
      await editPending.selectStatusReject();
    });
    await test.step("กรอกแสดงความคิดเห็น", async () => {
      await editPending.inputComment();
      await expect(
        page.getByTestId("rejectCategory").getByText("กรุณากรอกข้อมูล")
      ).toHaveText("กรุณากรอกข้อมูล");
      await expect(
        page.getByTestId("subRejectCategory").getByText("กรุณากรอกข้อมูล")
      ).toHaveText("กรุณากรอกข้อมูล");
      await editPending.buttonCancelReject();
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นอนุมัติ และกรอกเลขประจำตัวผู้เสียภาษีอากรไม่ครบ", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("เลือกสถานะเป็น อนุมัติ", async () => {
      await editPending.addStore();
      await editPending.chooseIds();
      await editPending.selectStatusApprove();
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ เฉพาะหัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumberIsFailed);
      await editPending.editMobileNo(testData.mobileNo);
      await editPending.editSecondMobile(testData.secondMobile);
      await editPending.editMail(testData.email);
      await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลร้านค้า", async () => {
        await editPending.editSelectFieldCustomerType();
        await editPending.inputFieldCustomerType1();
        await editPending.editSelectFieldStoreType();
        await editPending.inputFieldStoreType1();
        await editPending.editSelectFieldStarHours();
        await editPending.inputFieldStarHours();
        await editPending.editSelectFieldStarMin();
        await editPending.inputFieldStarMin();
        await editPending.editSelectFieldEndHours();
        await editPending.inputFieldEndHours();
        await editPending.editSelectFieldEndMin();
        await editPending.inputFieldEndMin1();
        await editPending.editSelectFieldDayOpen1();
        await editPending.editSelectFieldDayOpen2();
      });
      await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อที่อยู่สำหรับการจัดส่ง", async () => {
        await editPending.editFieldPostCode(testData.postCode);
        await editPending.editSelectFieldSubdistrict();
        await editPending.inputFieldSubdistrict();
        await editPending.editFieldAddress(testData.address);
        await editPending.editCheckBlockAddress();
        await editPending.clickButton();
      });
      await expect(
        page.locator(
          "//label[text()='เลขประจำตัวผู้เสียภาษีอากร *']/following-sibling::div"
        )
      ).toHaveText("จำนวนขั้นต่ำ 13 ตัว");
    });
  });

  test("กรณีแก้ไขข้อมูลแท็ปรอดำเนินการ โดยเปลี่ยนสถานะเป็นอนุมัติ และกรอกเบอร์โทรศัพท์ไม่ครบ", async ({
    page,
  }) => {
    const editPending = new StatusPending(page);

    await test.step("เลือกสถานะเป็น อนุมัติ", async () => {
      await editPending.chooseIds();
      await editPending.selectStatusApprove();
    });
    await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ เฉพาะหัวข้อข้อมูลผู้ลงทะเบียน", async () => {
      await editPending.editStoreName(testData.storeName);
      await editPending.editName(testData.name);
      await editPending.editSurname(testData.surname);
      await editPending.editTaxNumber(testData.taxNumber);
      await editPending.editMobileNo(testData.mobileNoIsFailed);
      await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อข้อมูลร้านค้า", async () => {
        await editPending.editSelectFieldCustomerType();
        await editPending.inputFieldCustomerType1();
        await editPending.editSelectFieldStoreType();
        await editPending.inputFieldStoreType1();
        await editPending.editSelectFieldStarHours();
        await editPending.inputFieldStarHours();
        await editPending.editSelectFieldStarMin();
        await editPending.inputFieldStarMin();
        await editPending.editSelectFieldEndHours();
        await editPending.inputFieldEndHours();
        await editPending.editSelectFieldEndMin();
        await editPending.inputFieldEndMin1();
        await editPending.editSelectFieldDayOpen1();
        await editPending.editSelectFieldDayOpen2();
      });
      await test.step("แก้ไขข้อมูลแท็ปรอดำเนินการ หัวข้อที่อยู่สำหรับการจัดส่ง", async () => {
        await editPending.editFieldPostCode(testData.postCode);
        await editPending.editSelectFieldSubdistrict();
        await editPending.inputFieldSubdistrict();
        await editPending.editFieldAddress(testData.address);
        await editPending.editCheckBlockAddress();
        await editPending.clickButton();
      });
      await expect(
        page.locator(
          "//label[text()='หมายเลขโทรศัพท์มือถือ *']/following-sibling::div"
        )
      ).toHaveText("จำนวนขั้นต่ำ 10 ตัว");
    });
  });
});

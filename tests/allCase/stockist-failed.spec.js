// const { test, expect } = require("@playwright/test");
// const { users } = require("../../data-test/data.json");
// const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
// const { TNTEbdPage } = require("../../pageObject/allCase/tnt-ebd-page");
// const {TNTEbdDeliveryZonePage,} = require("../../pageObject/allCase/tnt-delivery-zone-ebd");
// const { TNTuploadfilePage } = require("../../pageObject/allCase/tnt-upload-file-ebd");
// const { TNTEbdProductShelfPage } = require("../../pageObject/allCase/tnt-product-shelf-ebd");
// const testData = {
//   logo: "./../../data-test/image1.png",
//   store_name: "เจริญสุข",
//   registered_name: "เจริญสุข",
//   tax_id: "1-1111-11111-11-1",
//   tax_id_not_complete: "1-2345",
//   first_name: "มีสุข",
//   last_name: "ลืมเมือง",
//   tel_no: "0879876654",
//   tel_no_not_complete: "12345",
//   bank_account_name: "มีสุข ลืมเมือง",
//   bank: "ธนาคารทิสโก้",
//   account_no: "111111111111111111",
//   postcode: "10400",
//   sub_district: "ดินแดง",
//   address: "404/04",
// };
// const dataInformation = {
//   shopName: '',
//   registeredName: '',
//   taxId: '',
//   firstName: '',
//   lastName: '',
//   phoneNumber: '',
//   bankAccountName: '',
//   bank: '',
//   bankAccountNo: '',
// }
// const dataShopAddress = {
//   shopPostCode: '',
//   shopSubdistrict: '',
//   shopAddress: '',
// }
// const dataBillingAddress = {
//   billngPostcode: '10400',
//   billngSubdistrict: 'ดินแดง',
//   billingAddress: '11111',
// }
// const dataRegisInfo = {
//   StoreName: 'จุ่มร้านแซ่บคักคัก',
//   RegisteredName: 'บริษัท เดอะบาร์บีคิวพลาซ่า จำกัด',
//   TaxID: '2-1266-21023-18-5',
//   TaxIDNotComplete: "1-2345",
//   FirstName: 'ธนา',
//   LastName: 'รุ่งเรืองศรีสุข',
//   MobilePhoneNo: '088-1111112',
//   MobilePhoneNo_NotComplete: '088-11',
//   BankAccountName: '',
//   RegistrantSubdistrict: 'ธนาคารกสิกรไทย', 
//   BankAccountNo: '0111234567'
// };
// const dataStoreAddress = {
//   PostCode: '',
//   Subdistrict: '',
//   Address: 'บ้านเลขที่ 10 หมู่ 3 ต.บ้านบ่อ เขตห้วยขวาง กรุงเทพมหานคร 10310'
// }
// const dataBillingAddressDisable = {
//   BillingPostCode: '66000',
//   BillingSubdistrict: 'โรงช้าง',
//   BillingAddress: ''
// }
// const testDataDeliveryZone = {
//   deliveryZoneName: "หนองน้ำ",
//   minimumFee: "10000",
//   deliveryFee: "1000",
// };
// const dataproductshelf = {
  
//   unitprice: "200",
//   minimumquantity: "3",
//   maximumquantity: "10",
//   unitprice2: "324",
//   minimumquantity2: "1",
//   maximumquantity2: "20",
// }
// test.describe("Case : All Failed case [ stockist ]", async () => {
//   test("ตรวจสอบเมื่อผู้ใช้งานสร้างและแก้ไขข้อมูลร้านค้า stockist ไม่สำเร็จ", async ({ page }) => {
//     const adminLogin = new TNTLoginPage(page);
//     const tntEbd = new TNTEbdPage(page)
//     const element = page.locator('//div[@class=\'del\']//img[1]');
//     const enableEbdDocument = new TNTuploadfilePage(page);
//     const enableEbdDeliveryZone = new TNTEbdDeliveryZonePage(page);
//     const edbShelf = new TNTEbdProductShelfPage(page);

//     await test.step("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยไม่ได้กรอกข้อมูลในส่วนของข้อมูลผู้ลงทะเบียนไม่ครบทุกช่อง", async () => {
//       await adminLogin.gotoLoginAdminPage();
//       await adminLogin.loginAdminPage(users.adminEBD.username,users.adminEBD.password);
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail("#*");
//       await tntEbd.uploadLogo();
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.fillInAddress(testData.address);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageAddStockist_storeName("กรุณากรอกข้อมูล");
//       await tntEbd.gotoHomePage();
//     });

//     await test.step("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยไม่ได้กรอกข้อมูลในส่วนของที่ตั้งร้านค้าไม่ครบทุกช่อง", async () => {
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail("#*");
//       await tntEbd.uploadLogo(testData.logo);
//       await tntEbd.fillInStoreName(testData.store_name);
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageAddStockist_address("กรุณากรอกข้อมูล");
//       await tntEbd.errormessageAddStockist_billingAddress("กรุณากรอกข้อมูล");
//       await tntEbd.gotoHomePage();
//     });
//     await test.step("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยกรอกข้อมูลในส่วนของที่อยู่สำหรับการเรียกเก็บเงินไม่ครบทุกช่อง", async () => {
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail("#*");
//       await tntEbd.uploadLogo(testData.logo);
//       await tntEbd.fillInStoreName(testData.store_name);
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageAddStockist_billingAddress("กรุณากรอกข้อมูล");
//       await tntEbd.gotoHomePage();
//     });
//     await test.step("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยกรอกเลขประจำตัวผู้เสียภาษีอากรไม่ครบ", async () => {
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail("#*");
//       await tntEbd.uploadLogo(testData.logo);
//       await tntEbd.fillInStoreName(testData.store_name);
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id_not_complete);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.fillInAddress(testData.address);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageAddstockist_taxIdNoComplete("จำนวนขั้นต่ำ 13 ตัว");
//       await tntEbd.gotoHomePage();
//     });
//     await test.step("ผู้ใช้งานสร้างข้อมูลร้านค้าโดยกรอกหมายเลขโทรศัพท์ไม่ครบ", async () => {
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail("#*");
//       await tntEbd.uploadLogo(testData.logo);
//       await tntEbd.fillInStoreName(testData.store_name);
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no_not_complete);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.fillInAddress(testData.address);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageAddstockist_phoneNumberNoComplete("จำนวนขั้นต่ำ 10 ตัว");
//       await tntEbd.gotoHomePage();
//     }); 
//     await test.step('กรณีลบข้อมูลออกทั้งหมดในหน้าแก้ไขของเปิดใช้งาน', async () => {
//       await expect(page).toHaveURL("https://admin.aura-dev.site/stockist");
//       await tntEbd.gotoStockistPageEditByEnable();
//       await tntEbd.gotoStockistPageByEditBtn();
//       await tntEbd.fillInStoreName(dataInformation.shopName);
//       await tntEbd.fillInRegisteredName(dataInformation.registeredName);
//       await tntEbd.fillInTaxId(dataInformation.taxId);
//       await tntEbd.fillInFirstName(dataInformation.firstName);
//       await tntEbd.fillInLastName(dataInformation.lastName);
//       await tntEbd.fillInTelNo(dataInformation.phoneNumber);
//       await tntEbd.fillInNameAccount(dataInformation.bankAccountName);
//       await tntEbd.clearDropdownButton();
//       await tntEbd.fillInBankAccountNo(dataInformation.bankAccountNo);
//       await tntEbd.fillInPostCode(dataShopAddress.shopPostCode);
//       await tntEbd.fillInAddress(dataShopAddress.shopAddress);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_shopName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_taxID('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_firstName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_lastName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_phoneNumber('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bankAccountName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bank('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bankAccountNo('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopPostCode('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopSubdistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopDistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopProvince('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopAddress('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingPostCode('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingSubdistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingDistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingProvince('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingAddress('กรุณากรอกข้อมูล');
//       await tntEbd.fillInTelNo('080');
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_phoneNumber('จำนวนขั้นต่ำ 10 ตัว');
//       await tntEbd.fillInTaxId('1-11');
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_taxID('จำนวนขั้นต่ำ 13 ตัว');
//       await tntEbd.gotoHomePage();
//     });
//     await test.step('กรณีลบข้อมูลออกทั้งหมดในหน้าแก้ไขของปิดใช้งาน', async () => {
//       await expect(page).toHaveURL("https://admin.aura-dev.site/stockist");
//       await tntEbd.gotoStockistPageEditByDisable();
//       await tntEbd.gotoStockistPageByEditBtn();
//       await page.getByRole('button', { name: 'ข้อมูลร้านค้า' }).click();
//       await tntEbd.fillInStoreName(dataInformation.shopName);
//       await tntEbd.fillInRegisteredName(dataInformation.registeredName);
//       await tntEbd.fillInTaxId(dataInformation.taxId);
//       await tntEbd.fillInFirstName(dataInformation.firstName);
//       await tntEbd.fillInLastName(dataInformation.lastName);
//       await tntEbd.fillInTelNo(dataInformation.phoneNumber);
//       await tntEbd.fillInNameAccount(dataInformation.bankAccountName);
//       await tntEbd.clearDropdownButton();
//       await tntEbd.fillInBankAccountNo(dataInformation.bankAccountNo);
//       await tntEbd.fillInPostCode(dataShopAddress.shopPostCode);
//       await tntEbd.fillInAddress(dataShopAddress.shopAddress);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_shopName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_taxID('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_firstName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_lastName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_phoneNumber('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bankAccountName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bank('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bankAccountNo('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopPostCode('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopSubdistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopDistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopProvince('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopAddress('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingPostCode('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingSubdistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingDistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingProvince('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingAddress('กรุณากรอกข้อมูล');
//       await tntEbd.fillInTelNo('080');
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_phoneNumber('จำนวนขั้นต่ำ 10 ตัว');
//       await tntEbd.fillInTaxId('1-11');
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_taxID('จำนวนขั้นต่ำ 13 ตัว');
//       await tntEbd.gotoHomePage();
//     });

//     await test.step('กรณีลบข้อมูลออกทั้งหมดในหน้าแก้ไขของทั้งหมด', async () => {
//       await expect(page).toHaveURL("https://admin.aura-dev.site/stockist");
//       await tntEbd.gotoStockistPageEditByEnable();
//       await tntEbd.gotoStockistPageByEditBtn();
//       await tntEbd.fillInStoreName(dataInformation.shopName);
//       await tntEbd.fillInRegisteredName(dataInformation.registeredName);
//       await tntEbd.fillInTaxId(dataInformation.taxId);
//       await tntEbd.fillInFirstName(dataInformation.firstName);
//       await tntEbd.fillInLastName(dataInformation.lastName);
//       await tntEbd.fillInTelNo(dataInformation.phoneNumber);
//       await tntEbd.fillInNameAccount(dataInformation.bankAccountName);
//       await tntEbd.clearDropdownButton();
//       await tntEbd.fillInBankAccountNo(dataInformation.bankAccountNo);
//       await tntEbd.fillInPostCode(dataShopAddress.shopPostCode);
//       await tntEbd.fillInAddress(dataShopAddress.shopAddress);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_shopName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_taxID('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_firstName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_lastName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_phoneNumber('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bankAccountName('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bank('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageInformation_bankAccountNo('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopPostCode('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopSubdistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopDistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopProvince('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_shopAddress('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingPostCode('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingSubdistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingDistrict('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingProvince('กรุณากรอกข้อมูล');
//       await tntEbd.errormessageShopAddres_billingAddress('กรุณากรอกข้อมูล');
//       await tntEbd.fillInTelNo('080');
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_phoneNumber('จำนวนขั้นต่ำ 10 ตัว');
//       await tntEbd.fillInTaxId('1-11');
//       await tntEbd.clickSaveButton();
//       await tntEbd.errormessageInformation_taxID('จำนวนขั้นต่ำ 13 ตัว');
//       await tntEbd.gotoHomePage();
//     });
//     await test.step('กรณีผู้ใช้งานอัพโหลดเอกสารร้านค้าไม่สำเร็จ อัพโหลดเอกสารที่ประเภทไฟล์ไม่ถูกต้อง', async () => {
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail('#*');
//       await tntEbd.uploadLogo(testData.logo);
//       await tntEbd.fillInStoreName(testData.store_name);
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.fillInAddress(testData.address)
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await enableEbdDocument.clickDocumenttab();
//       await enableEbdDocument.addUploadFileWrongType();
//       await enableEbdDocument.errormessageUploadFile(' ประเภทไฟล์ไม่ถูกต้อง');
//     })
//     await test.step('อัพโหลดเอกสารที่ไฟล์มีขนาดใหญ่เกินไป', async () => {
//       await enableEbdDeliveryZone.clickDeliveryZoneTab();
//       await enableEbdDocument.clickDocumenttab();
//       await enableEbdDocument.addUploadFileLargeSize();
//       await enableEbdDocument.errormessageUploadFile(' ไฟล์มีขนาดใหญ่เกินไป');
//       await tntEbd.gotoHomePage();
//     })
//     await test.step("ตรวจสอบการกรอกข้อมูลพื้นที่จัดส่ง โดยไม่ระบุโซน เพื่อเช็คปุ่มบันทึกว่าแสดงเป็นสถานะ disable", async () => {
//       await tntEbd.gotoStockistPageEditByDisable();
//       await tntEbd.gotoStockistPageByEditBtn();
//       await enableEbdDeliveryZone.clickDeliveryZoneTab();
//       await enableEbdDeliveryZone.addDeliveryZone();
//       await enableEbdDeliveryZone.editDeliveryZone(testDataDeliveryZone.deliveryZoneName);
//       await enableEbdDeliveryZone.editMinimumFee(testDataDeliveryZone.minimumFee);
//       await enableEbdDeliveryZone.editDeliveryFee(testDataDeliveryZone.deliveryFee);
//       await enableEbdDeliveryZone.buttonDisabledDeliveryzone();
//       await tntEbd.gotoHomePage();
//     });
//     await test.step('กรณีผู้ใช้งานไม่กรอกข้อมูล', async () => {
//       await tntEbd.clickButtonAddStockist();
//       await tntEbd.fillInEmail('#*');
//       await tntEbd.uploadLogo();
//       await tntEbd.fillInStoreName(testData.store_name);
//       await tntEbd.fillInRegisteredName(testData.registered_name);
//       await tntEbd.fillInTaxId(testData.tax_id);
//       await tntEbd.fillInFirstName(testData.first_name);
//       await tntEbd.fillInLastName(testData.last_name);
//       await tntEbd.fillInTelNo(testData.tel_no);
//       await tntEbd.fillInNameAccount(testData.bank_account_name);
//       await tntEbd.chooseYourBankServiceProvider(testData.bank);
//       await tntEbd.fillInBankAccountNo(testData.account_no);
//       await tntEbd.fillInPostCode(testData.postcode);
//       await tntEbd.chooseYourSubDistrict(testData.sub_district);
//       await tntEbd.fillInAddress(testData.address);
//       await tntEbd.checkboxSameAddress();
//       await tntEbd.clickSaveButton();
//       await edbShelf.gotoTabProductShelf();
//       await edbShelf.tabdisable();
//       await edbShelf.editProductDetails2();
//       await edbShelf.saveProductDetails();
//       await edbShelf.errormessageEditDetailProduct_UnitPrice('กรุณากรอกข้อมูล');
//       await edbShelf.errormessageEditDetailProduct_MinimumQuantity('กรุณากรอกข้อมูล');
//       await edbShelf.errormessageEditDetailProduct_MaximumQuantity('กรุณากรอกข้อมูล');
//     });
//     await test.step('กรณีผู้ใช้งานกรอกจำนวนขั้นต่ำเป็น 0', async () => {
//       await edbShelf.fillinMinimumQuantity('0');
//       await edbShelf.saveProductDetails();
//       await edbShelf.errormessageEditDetailProduct_MinimumQuantity('จำนวนขั้นต่ำ 1 ตัว');
//     });
//     await test.step('กรณีผู้ใช้งานกรอกจำนวนสูงสุดเป็น 0', async () => {
//       await edbShelf.fillinMaximumQuantity('0');
//       await edbShelf.saveProductDetails();
//       await edbShelf.errormessageEditDetailProduct_MaximumQuantity('จำนวนขั้นต่ำ 1 ตัว');
//     });
//   });
// });


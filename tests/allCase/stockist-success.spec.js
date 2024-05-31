// const { test, expect } = require("@playwright/test");
// const { TNTLoginPage } = require("../../pageObject/tnt-login-page");
// const { users } = require("../../data-test/data.json");
// const { TNTEbdPage } = require("../../pageObject/allCase/tnt-ebd-page");
// const { TNTuploadfilePage } = require("../../pageObject/allCase/tnt-upload-file-ebd");
// const { TNTEbdDeliveryZonePage } = require("../../pageObject/allCase/tnt-delivery-zone-ebd");
// const { TNTEbdProductShelfPage } = require("../../pageObject/allCase/tnt-product-shelf-ebd");

// test.describe("Case : All success case [ stockist ] ", async () => {
//     test("Stockist สามารถสร้างร้านค้าได้ => Login OTP ครั้งแรกสำเร็จ หลังจาก EBD เพิ่ม stockist account", async ({
//         page,
//     }) => {
//         const dataTest1 = {
//             ShopName: "ร้าน no.11",
//             registerName: 'คนที่หนึ่ง',
//             firstName: "Jame",
//             lastName: "smith",
//             idTax: "1-3207-01349-00-1",
//             mobileNo: "090-3303030",
//             accountName: 'nana Smith',
//             bank: 'ธนาคารไทยพาณิชย์',
//             accountNumber: '123456789012345667',
//             email: "user1@odds.team",
//             cusType: "TT-DS",
//             storeType: "ร้านเบ็ดเตล็ด",
//             openHours: "01",
//             openMin: "01",
//             closeH: "08",
//             closeM: "08",
//             postCode: "10110",
//             subdistrict: "คลองเตย",
//             address: "39/3",
//             billpoCode: "74110",
//             billsubdistrict: "คลองมะเดื่อ",
//             billaddress: "49/3 หมู่ 3",
//             deliveryZoneName: "หนองน้ำ",
//             minimumFee: "10000",
//             deliveryFee: "1000",
//             unitprice: "200",
//             minimumquantity: "3",
//             maximumquantity: "10",
//             unitprice2: "324",
//             minimumquantity2: "1",
//             maximumquantity2: "20"
//         };
//         const dataTest2 = {
//             ShopName: "ร้าน no.22",
//             registerName: 'คนที่สอง',
//             firstName: "sompong",
//             lastName: "bunsawat",
//             idTax: "2-2222-20202-00-2",
//             mobileNo: "020-2203030",
//             accountName: 'sompong bunsawat',
//             bank: 'ธนาคารกรุงไทย',
//             accountNumber: '123456789012345667',
//             email: "user2@odds.team",
//             cusType: "TT-DS",
//             storeType: "ร้านเบ็ดเตล็ด",
//             openHours: "01",
//             openMin: "01",
//             closeH: "08",
//             closeM: "08",
//             postCode: "10900",
//             subdistrict: "จตุจักร",
//             address: "39/3",
//             billpoCode: "74110",
//             billsubdistrict: "คลองมะเดื่อ",
//             billaddress: "49/3 หมู่ 3",
//         };
//         const dataTest3 = {
//             ShopName: "ร้าน no33",
//             registerName: 'คนที่สาม',
//             firstName: "kornkanok",
//             lastName: "smith",
//             idTax: "1-3207-01349-00-1",
//             mobileNo: "090-3303030",
//             accountName: 'korn Smith',
//             bank: 'ธนาคารกรุงศรีอยุธยา',
//             accountNumber: '123456789012345667',
//             email: "user3@odds.team",
//             cusType: "TT-DS",
//             storeType: "ร้านเบ็ดเตล็ด",
//             openHours: "01",
//             openMin: "01",
//             closeH: "08",
//             closeM: "08",
//             postCode: "10150",
//             subdistrict: "จอมทอง",
//             address: "39/3",
//             billpoCode: "10140",
//             billsubdistrict: "ทุ่งครุ",
//             billaddress: "49/3 หมู่ 3",
//         };
//         const dataTest4 = {
//             ShopName: "ร้าน no55",
//             registerName: 'คนที่สี่',
//             firstName: "Preyaporn",
//             lastName: "smith",
//             idTax: "1-3207-01349-00-1",
//             mobileNo: "090-3303030",
//             accountName: 'preyaporn Smith',
//             bank: 'ธนาคารกรุงไทย',
//             accountNumber: '123456789012345667',
//             email: "user4@odds.team",
//             cusType: "TT-DS",
//             storeType: "ร้านเบ็ดเตล็ด",
//             openHours: "01",
//             openMin: "01",
//             closeH: "08",
//             closeM: "08",
//             postCode: "10160",
//             subdistrict: "บางหว้า",
//             address: "39/3",
//             billpoCode: "10500",
//             billsubdistrict: "บางรัก",
//             billaddress: "49/3 หมู่ 3",
//         };

//         const adminLogin = new TNTLoginPage(page);
//         await adminLogin.gotoLoginAdminPage();
//         await adminLogin.loginAdminPage(users.adminEBD.username, users.adminEBD.password);
//         const tntEbd = new TNTEbdPage(page);
//         const enableEbdDocument = new TNTuploadfilePage(page);
//         const ebdDeliveryZone = new TNTEbdDeliveryZonePage(page);
//         const edbShelf = new TNTEbdProductShelfPage(page);

//         await test.step(" CASE : EBD ทำการสร้าง ร้านค้าส่ง โดยเลือกสถานะ เปิดการใช้งาน โดย กรอกข้อมูลครบถ้วน", async () => {
//             await tntEbd.clickButtonAddStockist();
//             await page.locator('#flexSwitchCheckChecked').check();
//             const a = await tntEbd.fillInEmail('#*');
//             await tntEbd.fillInStoreName(dataTest1.ShopName);
//             await tntEbd.fillInRegisteredName(dataTest1.registerName);
//             await tntEbd.fillInTaxId(dataTest1.idTax);
//             await tntEbd.fillInFirstName(dataTest1.firstName);
//             await tntEbd.fillInLastName(dataTest1.lastName);
//             await tntEbd.fillInTelNo(dataTest1.mobileNo);
//             await tntEbd.fillInNameAccount(dataTest1.accountName);
//             await tntEbd.chooseYourBankServiceProvider(dataTest1.bank);
//             await tntEbd.fillInBankAccountNo(dataTest1.accountNumber);
//             await tntEbd.fillInPostCode(dataTest1.postCode);
//             await tntEbd.chooseYourSubDistrict(dataTest1.subdistrict);
//             await tntEbd.fillInAddress(dataTest1.address);
//             await tntEbd.checkboxSameAddress();
//             await tntEbd.clickSaveButton();
//             await tntEbd.gotoHomePage();
//             await expect(page.getByRole('cell', { name: a }).first()).toBeVisible();
//         });
//         await test.step('EBD ทำการอัปโหลดเอกสารร้านค้าสำเร็จ ในสถานะ เปิดใช้งาน', async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByEnable();
//             await tntEbd.gotoStockistPageByEditBtn();
//             await enableEbdDocument.clickDocumenttab();
//             await enableEbdDocument.addIDcard();
//             await enableEbdDocument.addLiquorLicense();
//             await enableEbdDocument.addTobaccoLicense();
//             await enableEbdDocument.addStorePicture();
//             await enableEbdDocument.addPORPOR20();
//             await tntEbd.clickSaveButton();
//         });
//         await test.step('EBD ผู้ใช้งานแก้ไขพื้นที่จัดส่งได้สำเร็จ ในสถานะ เปิดใช้งาน', async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByEnable();
//             await tntEbd.gotoStockistPageByEditBtn();
//             await ebdDeliveryZone.clickDeliveryZoneTab();
//             await ebdDeliveryZone.addDeliveryZone();
//             await ebdDeliveryZone.editDeliveryZone(dataTest1.deliveryZoneName);
//             await ebdDeliveryZone.pinDeliveryZone();
//             await ebdDeliveryZone.editMinimumFee(dataTest1.minimumFee);
//             await ebdDeliveryZone.editDeliveryFee(dataTest1.deliveryFee);
//             await ebdDeliveryZone.buttonSaveDeliveryzone();
//         })
//         await test.step('EBD กรณีผู้ใช้งานต้องการตรวจสอบการแก้ไขรายละเอียดสินค้า ในสถานะ เปิดใช้งาน', async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByEnable();
//             await tntEbd.gotoStockistPageByEditBtn();
//             await edbShelf.gotoTabProductShelf();
//             await edbShelf.tabdisable();
//             await edbShelf.editProductDetails();
//             await edbShelf.fillinUnitPrice(dataTest1.unitprice);
//             await edbShelf.fillinMinimumQuantity(dataTest1.minimumquantity);
//             await edbShelf.fillinMaximumQuantity(dataTest1.maximumquantity);
//             await edbShelf.saveProductDetails();
//         })
//         await test.step('EBD ทำการแก้ไข ร้านค้าส่ง ที่สถานะ เปิดการใช้งาน โดย แก้ไข้อมูลทุกช่อง', async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByEnable();
//             await page.waitForTimeout(500);
//             await tntEbd.gotoStockistPageByEditBtn();
//             await tntEbd.fillInStoreName(dataTest3.ShopName);
//             await tntEbd.fillInRegisteredName('คนที่สาม');
//             await tntEbd.fillInTaxId(dataTest3.idTax);
//             await tntEbd.fillInFirstName(dataTest3.firstName);
//             await tntEbd.fillInLastName(dataTest3.lastName);
//             await tntEbd.fillInTelNo(dataTest3.mobileNo);
//             await tntEbd.fillInNameAccount(dataTest3.accountName);
//             await tntEbd.chooseYourBankServiceProvider(dataTest3.bank);
//             await tntEbd.fillInBankAccountNo(dataTest3.accountNumber);
//             await tntEbd.fillInPostCode(dataTest3.postCode)
//             await tntEbd.chooseYourSubDistrict(dataTest3.subdistrict);
//             await tntEbd.fillInAddress(dataTest3.address);
//             await tntEbd.clickSaveButton();
//             await page.waitForTimeout(1000);
//             await tntEbd.gotoHomePage();
//             await page.waitForTimeout(1000);
//             await expect(page.getByRole('cell', { name: dataTest3.ShopName }).first()).toBeVisible();
//         });
//         await test.step('EBD ทำการแก้ไข ร้านค้าส่ง ที่สถานะ เปิดการใช้งาน เป็น ปิดการใช้งาน', async () => {
//             await tntEbd.gotoStockistPageByEditBtn();
//             await tntEbd.changeStatus();
//             await tntEbd.gotoHomePage();
//             await page.waitForTimeout(1000);
//             await tntEbd.gotoStockistPageEditByDisable();
//             await expect(page.getByRole('cell', { name: dataTest3.ShopName }).first()).toBeVisible();
//         });
//         await test.step(" CASE : EBD ทำการสร้าง ร้านค้าส่ง เลือกสถานะ ปิดการใช้งาน โดย กรอกข้อมูลครบถ้วน ", async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.clickButtonAddStockist();
//             const b = await tntEbd.fillInEmail('#*');
//             await tntEbd.fillInStoreName(dataTest2.ShopName);
//             await tntEbd.fillInRegisteredName(dataTest2.registerName);
//             await tntEbd.fillInTaxId(dataTest2.idTax);
//             await tntEbd.fillInFirstName(dataTest2.firstName);
//             await tntEbd.fillInLastName(dataTest2.lastName);
//             await tntEbd.fillInTelNo(dataTest2.mobileNo);
//             await tntEbd.fillInNameAccount(dataTest2.accountName);
//             await tntEbd.chooseYourBankServiceProvider(dataTest2.bank);
//             await tntEbd.fillInBankAccountNo(dataTest2.accountNumber);
//             await tntEbd.fillInPostCode(dataTest2.postCode);
//             await tntEbd.chooseYourSubDistrict(dataTest2.subdistrict);
//             await tntEbd.fillInAddress(dataTest2.address);
//             await tntEbd.checkboxSameAddress();
//             await tntEbd.clickSaveButton();
//         });
//         await test.step('ผู้ใช้งานอัพโหลดเอกสารร้านค้าสำเร็จ', async () => {
//             await enableEbdDocument.clickDocumenttab();
//             await enableEbdDocument.addIDcard();
//             await enableEbdDocument.addLiquorLicense();
//             await enableEbdDocument.addTobaccoLicense();
//             await enableEbdDocument.addStorePicture();
//             await enableEbdDocument.addPORPOR20();
//             await tntEbd.clickSaveButton();
//         });
//         await test.step('ผู้ใช้งานเพิ่มพื้นที่จัดส่งสินค้าสำเร็จ', async () => {
//             await tntEbd.gotoStockistPageEditByDisable();
//             await tntEbd.gotoStockistPageByEditBtn();
//             await ebdDeliveryZone.clickDeliveryZoneTab();
//             await ebdDeliveryZone.addDeliveryZone();
//             await ebdDeliveryZone.editDeliveryZone(dataTest1.deliveryZoneName);
//             await ebdDeliveryZone.pinDeliveryZone();
//             await ebdDeliveryZone.editMinimumFee(dataTest1.minimumFee);
//             await ebdDeliveryZone.editDeliveryFee(dataTest1.deliveryFee);
//             await ebdDeliveryZone.buttonSaveDeliveryzone();
//         });
//         await test.step('ผู้ใช้งานเพิ่มสินค้าไปยังชั้นวางสินค้าสำเร็จ', async () => {
//             await edbShelf.gotoTabProductShelf();
//             await edbShelf.tabdisable();
//             await edbShelf.changeStatus_shelf();
//             await edbShelf.fillinUnitPrice(dataTest1.unitprice);
//             await edbShelf.fillinMinimumQuantity(dataTest1.minimumquantity);
//             await edbShelf.fillinMaximumQuantity(dataTest1.maximumquantity);
//             await edbShelf.saveProductDetails();
//             await tntEbd.gotoHomePage();
//         });
//         await test.step('EBD ทำการแก้ไข Stockist สถานะ ปิดการใช้งาน โดย แก้ไข้อมูลทุกช่อง', async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByDisable();
//             await tntEbd.gotoStockistPageByEditBtn();
//             await tntEbd.fillInStoreName(dataTest4.ShopName);
//             await tntEbd.fillInRegisteredName(dataTest4.registerName);
//             await tntEbd.fillInTaxId(dataTest4.idTax);
//             await tntEbd.fillInFirstName(dataTest4.firstName);
//             await tntEbd.fillInLastName(dataTest4.lastName);
//             await tntEbd.fillInTelNo(dataTest4.mobileNo);
//             await tntEbd.fillInNameAccount(dataTest4.accountName);
//             await tntEbd.chooseYourBankServiceProvider(dataTest4.bank);
//             await tntEbd.fillInBankAccountNo(dataTest4.accountNumber);
//             await tntEbd.fillInPostCode(dataTest4.postCode);
//             await tntEbd.chooseYourSubDistrict(dataTest4.subdistrict);
//             await tntEbd.fillInAddress(dataTest4.address);
//             await tntEbd.clickSaveButton();
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByDisable();
//             await expect(page.getByRole('cell', { name: dataTest4.ShopName }).first()).toBeVisible();
//         });
//         await test.step('EBD ทำการแก้ไข Stockist สถานะ ปิดการใช้งาน เป็น เปิดการใช้งาน', async () => {
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByDisable();
//             await tntEbd.gotoStockistPageByEditBtn();
//             await tntEbd.changeStatus();
//             await tntEbd.gotoHomePage();
//             await tntEbd.gotoStockistPageEditByEnable();
//             await page.waitForTimeout(5000);
//             await expect(page.getByRole('cell', { name: dataTest4.ShopName }).first()).toBeVisible();
//         });
        
//     });
// });

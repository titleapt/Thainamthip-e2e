//deliveryzone-ebd
const { expect } = require("@playwright/test");

exports.TNTEbdDeliveryZonePage = class TNTEbdDeliveryZonePage {
  constructor(page) {
    this.tabDeliveryZone = page.locator(`(//button[@class='update-mode'])[2]`);
    this.addDeliveryZoneButton = page.locator(`//div[text()=' เพิ่มพื้นที่จัดส่ง ']`)
    this.name = page.locator("id=name")
    this.map = page.locator("id=map")
    this.minimumFee = page.locator("id=minimumFee")
    this.deliveryFee = page.locator("id=deliveryFee")
    this.submitButton = page.locator(`//button[@type='submit']`)
    this.editButton = page.locator(`//img[@class='image-add mr-3']`)
    this.trashButton = page.locator(`//i[@class='fa-regular fa-trash']`)
    this.deleteButon = page.locator(`//button[@data-cy='button-confirm']`)
    this.cancelButton = page.locator(`//button[@data-cy='button-close']`)
    this.closeButton = page.locator(`//button[@data-cy='cross-close']`)
  }
  async clickDeliveryZoneTab() {
    await expect(this.tabDeliveryZone).toBeVisible();
    await this.tabDeliveryZone.click();
  }
  async addDeliveryZone() {
    await expect(this.addDeliveryZoneButton).toBeVisible();
    await this.addDeliveryZoneButton.click();
  }
  async editDeliveryZone(text) {
    await this.name.fill(text);
  }
  async pinDeliveryZone() {
    await this.map.click({
      position: { x: 230, y: 240 },
    });
    await this.map.click({
      position: { x: 50, y: 150 },
    });
    await this.map.click({
      position: { x: 150, y: 100 },
    });
    await this.map.click({
      position: { x: 230, y: 150 },
    });
    await this.map.click({
      position: { x: 300, y: 100 },
    });
    await this.map.click({
      position: { x: 400, y: 150 },
    });
    await this.map.click({
      position: { x: 230, y: 240 },
    });
  }
  async editMinimumFee(text) {
    await this.minimumFee.fill(text);
  }
  async editDeliveryFee(text) {
    await this.deliveryFee.fill(text);
  }
  async buttonSaveDeliveryzone() {
    await expect(this.submitButton).toBeVisible();
    await this.submitButton.click();
  }
  async buttonDisabledDeliveryzone() {
    await expect(this.submitButton).toBeDisabled();
  }
  async buttonEditDeliveryZone(){
    await this.editButton.click();
  }
  async buttonTrash(){
    await this.trashButton.click();
  }
  async buttonDeleteDeliveryZone(){
    await this.deleteButon.click();
  }
  async buttonCancelDeliveryZone(){
    await this.cancelButton.click();
  }
  async buttonCloseDeliveryZone(){
    await this.closeButton.click();
  }
};

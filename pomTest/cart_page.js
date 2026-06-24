exports.cart = class cart {
  constructor(page) {
    this.page = page;
    this.bookLink = `a[href="/books"]`,
    this.bookName = `.product-title a[href="/health"]`,
    this.addToCart = "#add-to-cart-button-22"
    
  }
   async addBookCart(){
    await this.page.locator(this.bookLink).first().click();
    await this.page.locator(this.bookName).click();
    await this.page.locator(this.addToCart).click();
  }
   
}
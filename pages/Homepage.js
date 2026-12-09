export class Homepage
{
  constructor(page)
  {
    this.page=page;
    this.logo = page.getByTestId("header-logo");
    this.title = page.getByTestId("shop-now-womens-wear");
    this.sort = page.locator("#sort-select");
    this.addtocart = page.getByTestId("add-to-cart-2");
    this.carticon = page.locator("#cartdesk");
    this.checkout = page.locator("#checkoutBtn");
  }
  async clicklogo()
  {
    await this.logo.click();
  }
  async clicktitle()
  {
    await this.title.click();
  }
  async clickDrop()
  {
    await this.sort.click();
    await this.sort.selectOption({label : "Price: High to Low"});
  }
  async clickaddtocart()
  {
    await this.addtocart.click();
    await this.carticon.click();
  }
  async clickcheckout()
  {
    await this.checkout.click();
  }
  async scnshot()
  {
    await this.page.screenshot({path : "screenshot.png", fullPage : true});
    await this.page.locator("#cartdesk").screenshot({path : "carticon.png"});
  }
  async rightclick()
  {
    await this.page.locator("#cartdesk").click({button : "right"});
  }
  async doubleclick()
  {
    await this.page.locator("#cartdesk").dblclick();
  }


}
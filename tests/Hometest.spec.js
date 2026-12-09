import {test,expect} from '..//Fixtures/test-fixture'

test.describe("QA Automation",()=>
{
  test.beforeEach("URL Loading ", async ({page,home})=>
  {
    await page.goto("https://shop.qaautomationlabs.com/shop.php");
    await expect(page).toHaveURL(/shop.php/);
  })

  test("logo validation", async({page,home})=>
  {
      await expect(home.logo).toBeVisible();
      await home.clicklogo();
  })

  test("title validation", async({page,home})=>
  {
      await expect(home.title).toHaveText("Shop Now");
      await home.clicktitle();
  })
  
  test("Dropdown Click", async({page,home})=>   
  {
      await home.clicktitle();
      await expect(page).toHaveURL(/womens-wear.php/);
      await home.clickDrop();
      await expect(home.sort).toHaveValue("price-desc");

  })

  test("Add to cart Validation", async({page,home})=>
  {  
      await home.clicktitle();
      await home.clickDrop();
      await expect(home.addtocart).toHaveText("Add to Cart");
      await home.clickaddtocart();
  })

  test("Checkout Validation", async({page,home})=>
  {
      await home.clicktitle();
      await home.clickDrop();
      await page.waitForTimeout(2000);
      await home.clickaddtocart();
      await page.waitForTimeout(2000);
      await home.clickcheckout();
      await expect(page).toHaveURL(/checkout.php/);
      
  })

  test("Screenshot Validation", async({page,home})=>
  {
    await home.scnshot();
  })

  test("Right Click Validation", async({page,home})=>
  {
    await home.rightclick();
  })

  test("Double Click Validation", async({page,home})=>
  {
    await home.doubleclick();
  })


})
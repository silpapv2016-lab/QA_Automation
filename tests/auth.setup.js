import {test as setup,expect} from '@playwright/test'
const authFile = "playwright/auth/auth.json";

setup("authenticate", async({page})=> 
{
console.log("BASE URL:", process.env.BASE_URL);
console.log("USERNAME:", process.env.USERNAME);
console.log("PASSWORD:", process.env.PASSWORD);
    await page.goto(process.env.BASE_URL)
    await page.locator("#email").fill(process.env.TEST_USERNAME)
    await page.locator("#password").fill(process.env.PASSWORD)
    await page.locator("#loginBtn").click();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(`${process.env.BASE_URL}/shop.php`);

    await page.context().storageState({path : authFile});
})

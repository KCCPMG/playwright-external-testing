import "dotenv/config";
import { test, expect } from '@playwright/test';

/**
 * Format:
 * [ENV_VARIABLE_NAME]=[value] npx playwright test
 * (Add --ui flag at end to open Playwright testing browser window)
 * To run on localhost, use
 * TEST_MODE=LOCAL npx playwright test
 * 
 * 
 */

console.log("process.env.TEST_MODE: ", process.env.TEST_MODE);

const BASE_URL = function() {
  if (process.env.TEST_MODE === "LOCAL") {
    return process.env.LOCAL_BASE_URL;
  } else if (process.env.TEST_MODE === "OPS") {
    return process.env.OPS_BASE_URL;
  } else if (process.env.TEST_MODE === "BACKUP_PRODUCTION") {
    return process.env.BACKUP_PRODUCTION_BASE_URL;
  } else if (process.env.TEST_MODE === "MAIN_PRODUCTION") {
    return process.env.MAIN_PRODUCTION_BASE_URL;
  } else return process.env.LOCAL_BASE_URL;
}()

console.log("BASE_URL: ", BASE_URL);


/**
 * Below is a sample test which can be run by 
 * un-commenting, which allows the script above
 * to run if later tests are commented out.
 */
// test("sample test", async ({page}) => {
//   expect(2).toBe(2);
// })

test('is DocSpot homepage', async ({page}) => {
  await page.goto(BASE_URL);
  const pageTitle = await page.title();
  console.log(pageTitle);
  await expect(page).toHaveTitle('DocSpot');
})

test('log into DocSpot', async ({page}) => {
  await page.goto(BASE_URL);
  await expect(page).toHaveTitle('DocSpot');

  await page.getByRole('link', {name: 'Sign In'}).click();
  await expect(page).toHaveURL(BASE_URL + "/user");

  // have not tested below, captcha prevention

  await page.getByLabel(" Username or email: ").fill(process.env.USERNAME);
  await page.getByLabel(" Password: ").fill(process.env.PASSWORD);

  await page.getByRole('button', { name: "Sign In" }).click();

})
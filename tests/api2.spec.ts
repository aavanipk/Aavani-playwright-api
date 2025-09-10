//Modify api response

import { test, expect } from '@playwright/test';
 import tags from '../test-data/tags.json'
test.beforeEach(async ({page})=>{
  await page.route('*/**/api/tags',async route=>{
    
    await route.fulfill({
      body:JSON.stringify(tags)
    })
  });

  //intercepting api url-continue api- get response
  await page.route('*/**/api/articles*',async route=>{
   const response= await route.fetch();
   const responseBody= await response.json();
   //modify the first object in articles array
   responseBody.articles[0].title="This is a test title"
   responseBody.articles[0].description="This is a description"

   //fulfill the modified response as a desired respone to the appln
   await route.fulfill({
    body: JSON.stringify(responseBody)
   })
  })

  await page.goto('https://conduit.bondaracademy.com/')
})
 

test('has title', async ({ page }) => {
 
  await expect(page.locator('.navbar-brand')).toHaveText('conduit');
  
  //assert the changed text to be displayed on the first article which we modified
  //await page.waitForSelector('app-article-list h1');
 await expect(page.locator('app-article-list h1').first()).toHaveText('This is a test title')
  await expect(page.locator('app-article-list p').first()).toHaveText('This is a description')
  await page.waitForTimeout(1000)

});
 
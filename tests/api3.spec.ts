import { test, expect, } from '@playwright/test';
 import tags from '../test-data/tags.json'
import { request } from 'http';
test.beforeEach(async ({page})=>{
  await page.route('*/**/api/tags',async route=>{
   
    await route.fulfill({
      body:JSON.stringify(tags)
    })
  })
 
 
 
  await page.goto('https://conduit.bondaracademy.com/')
})
 
 
test('has title', async ({ page }) => {
    await page.route('*/**/api/articles*',async route=>{
        const response= await route.fetch();
        const responseBody= await response.json();
        //modify the first object in articles array
        responseBody.articles[0].title="This is a Mock test title"
        responseBody.articles[0].description="This is a Mock description"
     
        //fulfill the modified response as a desired respone to the appln
        await route.fulfill({
         body: JSON.stringify(responseBody)
        })
       })
 
       await page.getByText('Global Feed').click();
  await expect(page.locator('.navbar-brand')).toHaveText('conduit');
 
  //assert the changed text to be displayed on the first article which we modified
 
 await expect(page.locator('app-article-list h1').first()).toHaveText('This is a Mock test title')
  await expect(page.locator('app-article-list p').first()).toHaveText('This is a Mock description')
 
 
});
 

//deleting article

test('delete article', async({page, request})=>{
  //perform post request and provide url where we want to send the request, 2-we need to provide the object with username and pw that we want to send to the api inorder to get token
  //in playwright, the reqest body call data-we ooen data object and pass payload
  //after this request will be performed,with the username and password , we need to save the response to a constant
    const response=await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
      data:{
        "user":{"email":"aavanianilpk@gmail.com","password":"Aavani@2003"}
      }
    })

    //after the request is performed,we want to get the result and process their responsebody
    const responseBody=await response.json();
    //console.log(responseBody.user.token); // to get the token from user object
    const accessToken=responseBody.user.token

    //api request to publish article- it will be done when we run this test

    const articleResponse=await request.post('https://conduit-api.bondaracademy.com/api/articles/',{
      data:{
        "article":{"title":"test","description":"test","body":"test","tagList":[]}
      },
      headers:{
        Authorization:`Token ${accessToken}`
      }
    })
    expect(articleResponse.status()).toEqual(201)
})

 

//POST CALL FOR API TESTING

import {test,expect} from '@playwright/test'

test('api testing post call 1',async({request})=>{
  const resp1=await request.post('/booking',{//as our baseurl is already defined in pw config file, we just need to specify the resource
    data:{
        "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
    }
  }); 
  // provided the header for this -content type also inside config file

  const jsonResp1=await resp1.json();
  console.log(jsonResp1);

  expect(resp1.status()).toBe(200);
  expect(resp1.statusText()).toBe("OK");
  expect(resp1.ok()).toBeTruthy();
  expect(jsonResp1.booking).toMatchObject({
    "firstname" : "Jim",
"lastname" : "Brown",
"totalprice" : 111,
"depositpaid" : true,
"bookingdates" : {
    "checkin" : "2018-01-01",
    "checkout" : "2019-01-01"
},
"additionalneeds" : "Breakfast"
})
expect(jsonResp1.booking.additionalneeds).toEqual('Breakfast');

})



//validate POST CALL with UI

test('POST api req with UI verification',async({request})=>{
    const resp2=await request.post('https://api.demoblaze.com/addtocart',{
        data:
            {"id":"0a3252ce-f01d-4a42-3f92-fb33efcef7ac","cookie":"user=598d81b7-7552-f2e6-aacb-06a44b4427fb","prod_id":3,"flag":false}
        
    })

    expect(resp2.status()).toBe(200);

})

//to verify with UI, if we are able to see that added item in UI

test('POST api req with UI verification to see added item',async({request,page})=>{
    await page.goto('https://demoblaze.com/');
    await page.getByText('Log in',{exact:true}).click();
    await page.locator('#loginusername').fill('aav');
    await page.locator('#loginpassword').fill('aav');

    await page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]').click();
    await page.getByText('Cart',{exact:true}).click();

    
const cartHeader = await page.getByText('Nexus 6', { exact: true });
    await expect(cartHeader).toBeVisible();

    console.log("Validation successful: 'Your Cart' is visible.");

    


})



//ways of passing headers
import {test,request,expect} from "@playwright/test";

let reqContext2
test.beforeAll("Before all the test",async()=>{
   reqContext2=await request.newContext({
    baseURL:"https://restful-booker.herokuapp.com/",
    extraHTTPHeaders:{
        Accept:"application/json"
    }
  })
})

test('API testing Get practice 1', async ({ request }) => {  //1.passing header directly along with the http method 
  const resp = await request.get('https://restful-booker.herokuapp.com/booking',{
    headers:{
        Accept:"application/json"
    }
  });
 
  console.log(await resp.json());
});

//using newcontext-2nd way

test('API testing Get practice 2', async () => {
  const reqContext=await request.newContext({
    baseURL:"https://restful-booker.herokuapp.com/" ,
    extraHTTPHeaders:{
        Accept:"application/json"
    }   //2nd-passing header in newcontext, along with baseURL which is common for all calls within the test
  })
  const resp = await reqContext.get('/booking');
  console.log(await resp.json());
});


test('API testing Get practice 3', async () => {  // 3rdd-we defined the headers along with baseUrl in a request context within the before all hook. so we can reuse it in any test within the typescript file, that will be applicable wherever we use that requestcontext
  
  const resp = await reqContext2.get('/booking');
                                                    
  console.log(await resp.json());
});

test("API testing get practice 4",async({request})=>{  //4th-we provideheaders along with baseURL in playwright.config.ts file
  const resp1=await request.get("/booking");  //only need to use the resource, baseURL already defined in config file
  console.log(await resp1.json());
})

//another api with same baseURL with resource and path  parameter

test("API testing get practice 5",async({request})=>{  
  const resp1=await request.get("/booking/1");  //1 is path/url parameter here
  console.log(await resp1.json());
})

//another api with same baseURL with query parameters( provided with ?), to find persons with specific firstname and lastname
test("API testing get practice 6",async({request})=>{  
  const resp1=await request.get("/booking?firstname=John&lastname=Smith");  //we provide resorce and query parameters
  console.log(await resp1.json()); // we will see all booking ids related to this firstname and lastname
})
//2nd way of prioviding query parameter- 
test("API testing get practice 7",async({request})=>{  
  const resp1=await request.get("/booking",{
    params:{
      firstname:"John",
      lastname:"Smith"
    }
  });  //we provide resorce within http req, then pass query parameters as an object, and in object as key value pair
  console.log(await resp1.json()); // we will see all booking ids related to this firstname and lastname
})

//adding assertions

test("API testing get practice 8",async({request})=>{  
  const resp1=await request.get("/booking/2");  
  console.log(await resp1.json());
  expect(resp1.status()).toBe(200);
  expect(resp1.ok()).toBeTruthy();
  // expect(await resp1.json()).toMatchObject({ //pass the json object which we received in resposne // putting await bcz json method returns us a promise

  // })
  //to get only the key -firstname from  response object -1st way
  //expect((await resp1.json()).firstname)

  //2nd way
  //const jsonResp= await resp1.json()
  //expect(jsonResp.firstname).toEqual("Josh");
  })

  //validate API with UI
  //website-demoblaze.com, api-entries
  test("API with UI verification",async({request,page})=>{ // for verification with UI, we are using page fixture here
    const resp2=await request.get('https://api.demoblaze.com/entries');
    const jsonResp2=await resp2.json() // store the json response to a variable
    //console.log(await resp2.json());
    console.log(jsonResp2);   // in the response, we are getting "items" as the key, so to get item number , we can call it with index number, we are getting items value inside the array
    console.log(jsonResp2.Items[0].title) //title of 1st item
    await page.goto('https://demoblaze.com/'); // when this link is opened, we need to validate the title of first item in the UI with the api response
    await expect(page.getByRole('link', {name:'Samsung galaxy s6'})).toHaveText(jsonResp2.Items[0].title);
  })
  
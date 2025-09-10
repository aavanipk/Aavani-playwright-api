//ways of passing baseURL
//wishinfinite video
import {test,request} from "@playwright/test";

let reqContext2
test.beforeAll("Before all the test",async()=>{
   reqContext2=await request.newContext({
    baseURL:"https://restful-booker.herokuapp.com/"
  })
})

test('API testing Get practice 1', async ({ request }) => {
  
  const resp = await request.get('https://restful-booker.herokuapp.com/booking');
 
  console.log(await resp.json());
});

//using newcontext-2nd way

test('API testing Get practice 2', async () => {
  const reqContext=await request.newContext({
    baseURL:"https://restful-booker.herokuapp.com/"    //1st-baseurl stored to a costant(requestcontext) so that we can use it many times , within newcontext we give baseurl as a key value pair
  })
  const resp = await reqContext.get('/booking');
  console.log(await resp.json());
});


test('API testing Get practice 3', async () => {  // 3rdd-we defined the baseUrl in a request context within the before all hook. so we can reuse it anywhere
  
  const resp = await reqContext2.get('/booking');
                                                    
  console.log(await resp.json());
});

test("API testing get practice 4",async({request})=>{  //4th-we provide baseURL in playwright.config.ts file
  const resp1=await request.get("/booking");  //only need to use the resource, baseURL already defined in config file
  console.log(await resp1.json());
})

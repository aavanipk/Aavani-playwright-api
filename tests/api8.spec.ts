//PATCH CALL FOR API TESTING
import {test,expect} from '@playwright/test'
//only required fields are passed in req body

test('api testing put call 1',async({request})=>{
   const respPatch=await request.patch('booking/1',{
    headers:{
        Autorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
    },
    data:{
        
    "firstname" : "James",
    "lastname" : "Brown"
    }
   })
   const jsonResp= await respPatch.json();
   console.log(jsonResp);
   expect(respPatch.status()).toBe(200);
   expect(respPatch.statusText()).toBe("OK");
   expect(respPatch.ok()).toBeTruthy();
   expect(jsonResp.toMatchObject({
    "firstname" : "James",
    "lastname" : "Brown"
   }))
   expect(jsonResp.additionalneeds).toEqual("Breakfast");

    //again performing get call to see the change
   const respGet= await request.get('https://restful-booker.herokuapp.com/booking/1');
   console.log(await respGet.json());
   expect(await respGet.json()).toMatchObject({
    "firstname" : "James",
    "lastname" : "Brown"
   })
})
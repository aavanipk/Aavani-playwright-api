//PUT CALL FOR API TESTING

import {test,expect} from '@playwright/test'

test('api testing put call 1',async({request})=>{
   const respPut=await request.put('booking/1',{
    headers:{
        Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
    },
    data:{
        
    "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
    }
   })
   const jsonResp= await respPut.json();
   console.log(jsonResp);
   expect(respPut.status()).toBe(200);
   expect(respPut.statusText()).toBe("OK");
   expect(respPut.ok()).toBeTruthy();
   expect(jsonResp.toMatchObject({
    "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
   }))
   expect(jsonResp.additionalneeds).toEqual("Breakfast");

    //again performing get call to see the change
   const respGet= await request.get('https://restful-booker.herokuapp.com/booking/1');
   console.log(await respGet.json());
   expect(await respGet.json()).toMatchObject({
    "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
   })
})
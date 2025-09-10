//basic authentication token for api testing
//authentication with API key

import {test,expect} from "@playwright/test";
//create token 
let tokenvalue;
test.beforeAll('basic auth', async({request})=>{
    const respToken=await request.put('https://restful-booker.herokuapp.com/booking/1',{
        data:{
            "username" : "admin",
    "password" : "password123"
        }
})
//we can save the auth token value to this variable
tokenvalue=(await respToken.json()).token;
console.log(await respToken.json());
})

test('authentication of put call using basic auth',async({request})=>{
    const respPut=await request.put('https://restful-booker.herokuapp.com/booking/1',{
        headers:{
            Cookie: "token="+ tokenvalue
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
    expect(respPut.status()).toBe(200);
})

test('authentication of delete call using basic auth',async({request})=>{
    const respDelete=await request.delete('https://restful-booker.herokuapp.com/booking/1',{
        headers:{
            Cookie: "token="+ tokenvalue
        }
    })
    expect(respDelete.status()).toBe(201);
})
  
    
    
/*test('auth with api key', async({request})=>{
    const resp=await request.put('https://restful-booker.herokuapp.com/booking/1',{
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
    });
    expect(resp.status()).toBe(200);
})*/
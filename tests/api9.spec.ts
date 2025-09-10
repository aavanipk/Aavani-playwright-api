//PASS REQUEST BODY FROM JSON

/*import {test,expect} from '@playwright/test';

//creating a new booking entry with given data
test('api testing- pass request body from json for post call',async ({request})=>{
  const respPost=await request.post('https://restful-booker.herokuapp.com/booking',{
    data:{  //headers are aleready in playwright.config.ts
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
  })
  const jsonResp= await respPost.json();
  expect(jsonResp.booking).toMatchObject({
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

  expect(jsonResp.booking.additionalneeds).toEqual("Breakfast")
})

test('api testing- pass request body from json for put call',async ({request})=>{
    
})*/

//pass req body with json file-way 2

import {test,expect} from '@playwright/test';
import apiJson from "../test-data/apidata.json"

//we can use the  variable "apijson" wherever we need the request payload
test('api testing- pass request body from json for post call',async ({request})=>{
  const respPost=await request.post('https://restful-booker.herokuapp.com/booking',{
    data:apiJson.postcalldata
  })
  const jsonResp= await respPost.json();
  expect(jsonResp.booking).toMatchObject(apiJson.postcalldata)

  expect(jsonResp.booking.additionalneeds).toEqual(apiJson.postcalldata.additionalneeds)
})

/*test('api testing- pass request body from json for put call',async ({request})=>{
    const respPut= await request.put('https://restful-booker.herokuapp.com/booking/1',{
      data:{
        "firstname" : "ann",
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

    const jsonResp2= await respPut.json();
    expect(jsonResp2).toMatchObject({
     "firstname" : "ann",
        "lastname" : "Brown",
        "totalprice" : 111,
        "depositpaid" : true,
        "bookingdates" : {
            "checkin" : "2018-01-01",
            "checkout" : "2019-01-01"
        },
        "additionalneeds" : "Breakfast" 
    });

    expect(jsonResp2.firstname).toEqual('ann');
})*/

//way 2 for put call- passing req body from json file

test('api testing- pass request body from json for put call',async ({request})=>{
  const respPut= await request.put('https://restful-booker.herokuapp.com/booking/1',{
    data:apiJson.putcalldata
  })

  const jsonResp2= await respPut.json();
  expect(jsonResp2).toMatchObject(apiJson.putcalldata);

  expect(jsonResp2.firstname).toEqual(apiJson.putcalldata.firstname);
})
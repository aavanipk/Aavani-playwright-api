//fetch and validate api response headers
import {test,expect} from "@playwright/test";
test('fetch and validate api response header', async({request})=>{
    const getResp=await request.get('/booking/1');
    //storing headers to a const
    const headersValue=getResp.headers();
    console.log(headersValue);
    expect(headersValue.server).toEqual("Cowboy");
    //we use square bracket here because the keyname is not a single word, its separated by hyphen
    expect(headersValue["x-powered-by"]).toEqual("Express");


    console.log("*****************************");
    const headersArr=getResp.headersArray();
    console.log(headersArr);
    //in the response for the headersArray call we get, each header and its value as key value pairs with name, value keys within arrays
    expect(headersValue.length).toBe(11);
    //we can fetch values of headersArray one by one
    headersArr.forEach((header)=>{
        //to print header key and value 
        console.log(header);
        //to print values only
        console.log(header.value);
        //to print keys only
        console.log(header.name);
        //to print both
        console.log(header.name +"::"+ header.value);
    })
})
//delete call 

import {test, expect} from "@playwright/test"

test('Delete call for API testing', async({request})=>{
    const respDelete=await request.delete('/booking/2');
    expect(respDelete.status()).toBe(201);
    const respDeleteText= await respDelete.text();
    console.log(respDeleteText);
    expect(respDeleteText).toEqual("Created");

    //performing get to see if resource is deleted

    const respGet= await request.get('/booking/2');
    console.log(respGet.status());
    expect(respGet.status()).toBe(404);

})
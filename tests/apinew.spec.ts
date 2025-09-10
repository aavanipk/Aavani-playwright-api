import {test,expect} from '@playwright/test';

test('API Delete request', async ({request})=>{
    const response1= await request.delete('https://reqres.in/api/users/2');
   
    expect(response1.status()).toBe(204);
 
   });

test('API Put request', async ({request})=>{
    const response1= await request.put('https://reqres.in/api/users/2',{
       data:{
           "name": "morpheus",
           "job": "leader"
       }
    })
   
    expect(response1.status()).toBe(200);
    const text= await response1.text();
    expect(text).toContain('morpheus');
    console.log(await response1.json());
   });
   


test('API Post request', async ({request})=>{
 const response1= await request.post('https://reqres.in/api/users',{
    data:{
        "name": "morpheus",
        "job": "leader"
    }
 })

 expect(response1.status()).toBe(201);
 const text= await response1.text();
 expect(text).toContain('morpheus');
 console.log(await response1.json());
});


test('Demo API Get request test', async({request})=>{
 const response= await request.get('https://reqres.in/api/users?page=2');
 expect(response.status()).toBe(200);
 const text= await response.text();
 expect(text).toContain('Michael');
 console.log(await response.json());
});
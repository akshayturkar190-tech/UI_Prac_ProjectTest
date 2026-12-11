
import { test, expect } from '@playwright/test';
import {meta , log} from 'reporting-labs';


// **/* called as wildcard pattern for URLS
test('Intercept and log request testing ', async ({ page }) => {
    meta({priority:'P3' , severity:'critical' , owner:'akkybro' , story:'US01', epic:'ep221', feature:'44', issue:'bug16'});

    await page.route('**/*', async (route) => {
        console.log(route.request().method(), route.request().url());
        await route.continue();  //url1...capture ...url2
    });

    await page.goto('https://naveenautomationlabs.com/opencart')
});

//interception and mocking 

test('mock search with fake JSON', async ({ page }) => {
meta({priority:'P0' , severity:'minor' , owner:'Akshay T' , story:'US02', epic:'ep321', feature:'54', issue:'bug21'});
    let fakeData = [
        { name: 'fake mobile pro', price: `$344` },
        { name: 'fake mobile pro MAX', price: `$3244` },

    ];
            console.log('this is akshays data')
            await log('this is akshays data')

    //https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook
    await page.route('**/index.php?route=product/search&search=macbook',async(route)=>{
    await route.fulfill({
        status:200,
        contentType:'application/json',
        body:JSON.stringify(fakeData)
        
    });
});

await page.goto('https://akshay.com/index.php?route=product/search&search=macbook');

await page.pause();
});
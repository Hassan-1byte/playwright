import {test} from "@playwright/test"


test('first Test',async ({page})=>{

await page.goto('http://localhost:4200/')

})
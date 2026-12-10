import { test,expect} from '@playwright/test'
import datas from '../util/data.json' with {type:'json'}
import { Camerinwebpage } from '../pages/camerinwebsite'

test('Book free counciling with valid data',async({page})=>{
    const camweb=new Camerinwebpage(page)
    await camweb.navigatetoapp()
    await camweb.bookfreecouncil()
})

test('explore button',async({page})=>{
    const camweb=new Camerinwebpage(page)
    await camweb.navigatetoapp()
await camweb.explorecourse()
await camweb.sendenqrybtnclick()
})

test('buttons and links',async({page})=>{
     const camweb=new Camerinwebpage(page)
    await camweb.navigatetoapp()
    await camweb.homebtnfunction()
})

test('Popular courses function',async({page})=>{
    const camweb=new Camerinwebpage(page)
    await camweb.navigatetoapp()
    await camweb.popularcourseslinks()
})

test('quick links section',async({page})=>{
const camweb=new Camerinwebpage(page)
    await camweb.navigatetoapp()
    await camweb.quicklinksfunction()
})

test('all links on the page are working', async ({ page, request }) => {
    const camweb=new Camerinwebpage(page)
    await camweb.navigatetoapp()
    await camweb.enquireabtinternshipfunction()
   
})




 




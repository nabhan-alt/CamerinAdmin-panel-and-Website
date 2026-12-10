import { test,expect} from '@playwright/test'
import { Adminpanelentry } from '../pages/camerinAdminpanelpositivetestcases'
import datas from '../util/data.json' with {type:'json'}

test('adminpanel login with validpassword and course added and then delete the course',async({page})=>{
 const admin=new Adminpanelentry(page)
 const validpassword=datas.camadminsvalidpass
 await admin.navigation()
 await admin.passdata(validpassword)
 await admin.assertiontosignedin()
 await admin.coursection()
 await admin.assertionwhencourseadded()
 const coursename=datas.coursename
 await admin.deletecourse(coursename)
 

})


test('click placements>upload placement>delete placement',async({page})=>{
    const admin=new Adminpanelentry(page)
 const validpassword=datas.camadminsvalidpass
 const studentname=datas.studentnamevalue
 await admin.navigation()
 await admin.passdata(validpassword)
 await admin.assertiontosignedin()
 await admin.placementsection()
 await admin.assertionwhenplacementadded()
 await admin.deleteplacement(studentname)
})

test('testimonial>upload testimonial>delete testimonial',async({page})=>{
     const admin=new Adminpanelentry(page)
 const validpassword=datas.camadminsvalidpass
 const testname=datas.testnamevalue
 await admin.navigation()
 await admin.passdata(validpassword)
 await admin.assertiontosignedin()
 await admin.testimonialssection()
 await admin.assertionwhenplacementadded()
 await admin.deletetestimonial(testname)
})

test('click hiringpartners>add partner>delete partner',async({page})=>{
    const admin=new Adminpanelentry(page)
 const validpassword=datas.camadminsvalidpass
 const partnername=datas.partnernamevalue
 await admin.navigation()
 await admin.passdata(validpassword)
 await admin.assertiontosignedin()
 await admin.hiringpartnersection()
 await admin.assertionwhenpartneradded()
 await admin.deletepartner(partnername)
})


test('click hero photo>replace photo',async({page})=>{
     const admin=new Adminpanelentry(page)
 const validpassword=datas.camadminsvalidpass
  await admin.navigation()
 await admin.passdata(validpassword)
 await admin.assertiontosignedin()
 await admin.heropicsection()
})

test('check enquiries and  then logout',async({page})=>{
     const admin=new Adminpanelentry(page)
     const validpassword=datas.camadminsvalidpass
     await admin.navigation()
     await admin.passdata(validpassword)
     await admin.assertiontosignedin()
     await admin.checkenquiriesandlogout()
})


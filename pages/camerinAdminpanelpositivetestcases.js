import {test,expect } from '@playwright/test'
export class Adminpanelentry{constructor(page){
    this.page=page
    this.passwordfield=page.locator('//input[@name="password"]')
    this.signinbutton=page.locator('//button[@class="btn"]')
    this.uploadplacementbtn=page.getByRole('button',{name :'Upload placement'})
    this.courses1sec=page.locator('//a[@href="?tab=courses"]')
    this.cousetitlefield=page.locator('//input[@name="title"]')
    this.coursedurationfld=page.locator('//input[@name="duration"]')
    this.coursegroup=page.locator('//input[@name="group"]')
    this.chooseimage=page.locator('//input[@type="file"]')
    this.description=page.locator('//textarea[@name="description"]')
    this.uploadcoursebtn=page.getByRole('button',{name :'Upload course'})
    this.placementsbtn=page.locator('//a[@href="?tab=placements"]')
    this.studentnamefld=page.locator('//input[@name="name"]')
    this.companynamefld=page.locator('//input[@name="company"]')
    this.designationfld=page.locator('//input[@name="role"]')
    this.choosephoto=page.locator('//input[@name="photo"]')
    this.testimonialsbtn=page.locator('//a[@href="?tab=testimonials"]')
    this.nametestifld=page.locator('//input[@name="name"]')
    this.rolencompnyfld=page.locator('//input[@name="role"]')
    this.choosevideo=page.locator('//input[@name="video"]')
    this.utubelink=page.locator('//input[@name="youtube"]')
    this.uthumpnail=page.locator('//input[@name="poster"]')
    this.uploadtestimonialbtn=page.getByRole('button',{name :'Upload testimonial'})
    this.hiringpartnersbtn=page.locator('//a[@href="?tab=partners"]')
    this.cpmnynamepartner=page.locator('//input[@name="name"]')
    this.chooselogo=page.locator('//input[@name="logo"]')
    this.addpartnerbtn=page.getByRole('button',{name :'Add partner'})
    this.heropicbtn=page.locator('//a[@href="?tab=hero"]')
    this.choosehero=page.locator('//input[@name="hero"]')
    this.replcepicbtn=page.getByRole('button',{name :'Replace photo'})
    this.enquiriesbtn=page.locator('//a[@href="?tab=leads"]')
    this.logoutbtn=page.locator('//a[@href="?logout=1"]')





}
async navigation(){
 await this.page.goto('https://lxv.co.in/camerin-site/admin.php') 
}





async passdata(validpassword){
await this.passwordfield.fill(validpassword)
await this.signinbutton.click()

}



async assertiontosignedin(){
   await expect(this.uploadplacementbtn).toBeVisible()
}



async coursection(){
      await this.courses1sec.click()
      await this.cousetitlefield.fill('Software Testing')
      await this.coursedurationfld.fill('3 months')
      await this.coursegroup.fill('IT & AI')
      await this.chooseimage.setInputFiles('util/Screenshot (1).png')
      await this.description.fill('i am currecntly making a move to be an intern here')
      await this.uploadcoursebtn.click()

}



async assertionwhencourseadded(){
  await expect(this.page.getByText('Course added.')).toBeVisible()
}



async deletecourse(coursename) {
  const courseForm = this.page.locator(
    `form.item:has(strong:text-is("${coursename}"))`
  );

  await expect(courseForm).toHaveCount(1)

  this.page.once('dialog', dialog => dialog.accept())
  await courseForm.getByRole('button', { name: 'Delete' }).click()

  await expect(this.page.getByText('Course deleted.')).toBeVisible()
}



async placementsection(){
  await this.placementsbtn.click()
  await this.studentnamefld.fill('Nabhan')
  await this.companynamefld.fill('Camerin')
  await this.designationfld.fill('Software Tester')
      await this.choosephoto.setInputFiles('util/Screenshot (4).png')
      await this.uploadplacementbtn.click()
}




async assertionwhenplacementadded(){
  await expect(this.page.getByText('Placement added.')).toBeVisible()
}



async deleteplacement(studentname) {
  const placementtag = this.page.getByText(studentname, { exact: true }).locator('xpath=ancestor::*[.//button[normalize-space()="Delete"]][1]')

  await expect(placementtag).toHaveCount(1)

  this.page.once('dialog', dialog => dialog.accept())
  await placementtag.getByRole('button', { name: 'Delete' }).click()

 
  await expect(this.page.getByText(/placement deleted/i)).toBeVisible()


  await expect(this.page.getByText(studentname, { exact: true })).toHaveCount(0)
}



async testimonialssection(){
  await this.testimonialsbtn.click()
  await this.nametestifld.fill('Nabhan')
  await this.rolencompnyfld.fill('Software Tester,Camerin')
      await this.choosevideo.setInputFiles('util/WhatsApp Video 2026-09-07 at 6.46.27 PM.mp4')
      await this.utubelink.fill('https://youtube.com/shorts/cKom7cJxaow?si=al_4W4ggX_efy3Vh')
      await this.uthumpnail.setInputFiles('util/Screenshot (27).png')
      await this.uploadtestimonialbtn.click()
}



async assertionwhenplacementadded(){
  await expect(this.page.getByText('Testimonial added.')).toBeVisible()
}



async deletetestimonial(testname){
  const testimonialtag = this.page.locator('form.item').filter({ has: this.page.getByText(testname, { exact: true }) })

  await expect(testimonialtag).toHaveCount(1)

  this.page.once('dialog',dialog => dialog.accept())
  await testimonialtag.getByRole('button',{name :'Delete'}).click()

  await expect(this.page.getByText(/Testimonial deleted/i)).toBeVisible()

  await expect(this.page.getByText(testname, {exact :true})).toHaveCount(0)
}



async hiringpartnersection(){
  await this.hiringpartnersbtn.click()
  await this.cpmnynamepartner.fill('CAMERIN GROUP')
      await this.chooselogo.setInputFiles('util/Screenshot (7).png')
      await this.addpartnerbtn.click()


}


async assertionwhenpartneradded(){
  await expect(this.page.getByText('Hiring partner added.')).toBeVisible()
}


async deletepartner(partnername){
  const partnertag = this.page.locator('form.item').filter({ has: this.page.getByText(partnername, { exact: true }) })

  await expect(partnertag).toHaveCount(1)

  this.page.once('dialog',dialog => dialog.accept())
  await partnertag.getByRole('button',{name :'Remove'}).click()

  await expect(this.page.getByText(/Partner removed/i)).toBeVisible()

  await expect(this.page.getByText(partnername, {exact :true})).toHaveCount(0)
}

async heropicsection(){
  await this.heropicbtn.click()
      await this.choosehero.setInputFiles('util/Screenshot (47).png')
      await this.replcepicbtn.click()


}


async checkenquiriesandlogout(){
   await this.enquiriesbtn.click()
  await expect(this.page.getByText(/enquiry form submissions/i)).toBeVisible()
  await this.logoutbtn.click()
  await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/admin.php')

}

}

import { test, expect } from '@playwright/test'

export class Camerinwebpage {
    constructor(page) {
        this.page = page
        this.bookfreecouncilbtn = page.getByRole('link', { name: 'Book free counselling' })
        this.dialog = page.getByRole('dialog', { name: 'Get a free career counselling' })
        this.namebox = this.dialog.getByLabel('Name')
        this.coursebox = this.dialog.getByLabel('Course')
        this.numberbox= this.dialog.getByLabel('Phone number')
        this.reqcallbtn = this.dialog.getByRole('button', { name: 'Request a call back' })
        this.explorecoursebtn=this.page.getByRole('link', { name: 'Explore courses' })
        this.closebtn=this.page.getByRole('button', { name: 'Close' })
        this.enqrnowbtn=this.page.getByText('Enquire now').nth(3)
        this.sendenqrybtn=this.page.getByRole('link', { name: 'Send enquiry' })
        this.homebtn=this.page.getByRole('link', { name: 'Home' })
        this.aboutbtn=this.page.getByRole('link', { name: 'About', exact: true })
        this.internshipbtn=this.page.getByRole('link', { name: 'Internship', exact: true })
        this.contactbtn=this.page.getByRole('link', { name: 'Contact' })
        this.pythonlink=this.page.getByRole('link', { name: 'Python Full Stack' })
        this.datasc=this.page.getByRole('link', { name: 'Data Science & ML' })
        this.datanlyts=this.page.getByRole('link', { name: 'Data Analytics with AI' })
        this.genai=this.page.getByRole('link', { name: 'Generative & Agentic AI' })
        this.softstng=this.page.getByRole('link', { name: 'Software Testing' })
        this.hospadmin=this.page.getByRole('link', { name: 'Hospital Administration' })
        this.aboutusbtn=this.page.getByRole('link', { name: 'About us' })
        this.coursesbtn=this.page.getByRole('link', { name: 'Courses', exact: true })
        this.placementsbtn=this.page.getByRole('link', { name: 'Placements' })
        this.whycamerinbtn=this.page.getByRole('link', { name: 'Why Camerin' })
        this.successstrbtn=this.page.getByRole('link', { name: 'Success stories' })
        this.blogsbtn=this.page.getByRole('link', { name: 'Blogs' })
        this.enquireabtinternshipsbtn=this.page.getByRole('link', { name: 'Enquire about internships' })
        this.facebookbtn=this. page.getByRole('link', { name: 'Facebook' })
        this.instabtn=this.page.getByRole('link', { name: 'Instagram' })
        this.linkedinbtn=this.page.getByRole('link', { name: 'LinkedIn' })
        this.utubebtn=this.page.getByRole('link', { name: 'YouTube' })
        this.whtspbtn=this.page.getByRole('link', { name: 'WhatsApp' })
    
   
    }

    async navigatetoapp() {
        await this.page.goto('https://lxv.co.in/camerin-site/index.php#top')
       await this.closebtn.click()
    }

    async bookfreecouncil() {
        await this.bookfreecouncilbtn.click()
         
        await expect(this.dialog).toBeVisible()
  
        await this.namebox.fill('Nabhan')
        await this.coursebox.selectOption('Python Full Stack Development')
        await this.numberbox.fill('9562492046')
        await this.reqcallbtn.click()

        await expect(this.page.getByText('Thank you. We will call you')).toBeVisible()
    }

    async explorecourse(){
        await this.explorecoursebtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.enqrnowbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#enquire')
    }


    async sendenqrybtnclick(){
        await this.sendenqrybtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#enquire')
    }

    async homebtnfunction(){
         await this.homebtn.click()
         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#top')
         await this.aboutbtn.click()
         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#about')
         await this.internshipbtn.click()
         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#internship')
         await this.contactbtn.click()
         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#contact')
        
    }

    async popularcourseslinks(){
        await this.pythonlink.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.datasc.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.datanlyts.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.genai.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.softstng.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.hospadmin.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')



    }

    async quicklinksfunction(){
        await this.aboutusbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#about')
        await this.coursesbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
        await this.placementsbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#placements')
        await this.whycamerinbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#why')
        await this.successstrbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#stories')
        await this.blogsbtn.click()
        await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#blogs')
    }
    

    async verifySocialLink(button, expectedHost) {
  const context = this.page.context();

  const [newPage] = await Promise.all([
    context.waitForEvent('page', { timeout: 3000 }).catch(() => null),
    button.click(),
  ]);

  if (newPage) {
    // Icon opened a new tab
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(new RegExp(expectedHost));
    await newPage.close();
  } else {
    // Icon navigated in the same tab
    await this.page.waitForURL(new RegExp(expectedHost), { timeout: 5000 });
    await this.page.goBack();
    await this.page.waitForLoadState();
  }

    }


  async enquireabtinternshipfunction() {
  await this.enquireabtinternshipsbtn.click()
  await expect(this.page).toHaveURL(/index\.php#contact/)

  await this.verifySocialLink(this.facebookbtn, 'https://lxv.co.in/camerin-site/index.php#')
  

  await this.verifySocialLink(this.instabtn, 'https://lxv.co.in/camerin-site/index.php#')
  

  await this.verifySocialLink(this.linkedinbtn, 'https://lxv.co.in/camerin-site/index.php#')
 

  await this.verifySocialLink(this.utubebtn, 'https://lxv.co.in/camerin-site/index.php#')
 

  await this.verifySocialLink(this.whtspbtn, 'https://lxv.co.in/camerin-site/index.php#')
  
}
}
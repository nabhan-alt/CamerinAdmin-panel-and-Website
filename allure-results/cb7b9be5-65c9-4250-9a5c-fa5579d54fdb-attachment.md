# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanelpositivetestcases.spec.js >> adminpanel login with validpassword and course added and then delete the course
- Location: tests\camerinAdminpanelpositivetestcases.spec.js:5:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByText('Course deleted.')
Expected: visible
Received: undefined

```

# Test source

```ts
  1   | import {test,expect } from '@playwright/test'
  2   | export class Adminpanelentry{constructor(page){
  3   |     this.page=page
  4   |     this.passwordfield=page.locator('//input[@name="password"]')
  5   |     this.signinbutton=page.locator('//button[@class="btn"]')
  6   |     this.uploadplacementbtn=page.getByRole('button',{name :'Upload placement'})
  7   |     this.courses1sec=page.locator('//a[@href="?tab=courses"]')
  8   |     this.cousetitlefield=page.locator('//input[@name="title"]')
  9   |     this.coursedurationfld=page.locator('//input[@name="duration"]')
  10  |     this.coursegroup=page.locator('//input[@name="group"]')
  11  |     this.chooseimage=page.locator('//input[@type="file"]')
  12  |     this.description=page.locator('//textarea[@name="description"]')
  13  |     this.uploadcoursebtn=page.getByRole('button',{name :'Upload course'})
  14  |     this.placementsbtn=page.locator('//a[@href="?tab=placements"]')
  15  |     this.studentnamefld=page.locator('//input[@name="name"]')
  16  |     this.companynamefld=page.locator('//input[@name="company"]')
  17  |     this.designationfld=page.locator('//input[@name="role"]')
  18  |     this.choosephoto=page.locator('//input[@name="photo"]')
  19  |     this.testimonialsbtn=page.locator('//a[@href="?tab=testimonials"]')
  20  |     this.nametestifld=page.locator('//input[@name="name"]')
  21  |     this.rolencompnyfld=page.locator('//input[@name="role"]')
  22  |     this.choosevideo=page.locator('//input[@name="video"]')
  23  |     this.utubelink=page.locator('//input[@name="youtube"]')
  24  |     this.uthumpnail=page.locator('//input[@name="poster"]')
  25  |     this.uploadtestimonialbtn=page.getByRole('button',{name :'Upload testimonial'})
  26  |     this.hiringpartnersbtn=page.locator('//a[@href="?tab=partners"]')
  27  |     this.cpmnynamepartner=page.locator('//input[@name="name"]')
  28  |     this.chooselogo=page.locator('//input[@name="logo"]')
  29  |     this.addpartnerbtn=page.getByRole('button',{name :'Add partner'})
  30  |     this.heropicbtn=page.locator('//a[@href="?tab=hero"]')
  31  |     this.choosehero=page.locator('//input[@name="hero"]')
  32  |     this.replcepicbtn=page.getByRole('button',{name :'Replace photo'})
  33  |     this.enquiriesbtn=page.locator('//a[@href="?tab=leads"]')
  34  |     this.logoutbtn=page.locator('//a[@href="?logout=1"]')
  35  | 
  36  | 
  37  | 
  38  | 
  39  | 
  40  | }
  41  | async navigation(){
  42  |  await this.page.goto('https://lxv.co.in/camerin-site/admin.php') 
  43  | }
  44  | 
  45  | 
  46  | 
  47  | 
  48  | 
  49  | async passdata(validpassword){
  50  | await this.passwordfield.fill(validpassword)
  51  | await this.signinbutton.click()
  52  | 
  53  | }
  54  | 
  55  | 
  56  | 
  57  | async assertiontosignedin(){
  58  |    await expect(this.uploadplacementbtn).toBeVisible()
  59  | }
  60  | 
  61  | 
  62  | 
  63  | async coursection(){
  64  |       await this.courses1sec.click()
  65  |       await this.cousetitlefield.fill('Software Testing')
  66  |       await this.coursedurationfld.fill('3 months')
  67  |       await this.coursegroup.fill('IT & AI')
  68  |       await this.chooseimage.setInputFiles('util/Screenshot (1).png')
  69  |       await this.description.fill('i am currecntly making a move to be an intern here')
  70  |       await this.uploadcoursebtn.click()
  71  | 
  72  | }
  73  | 
  74  | 
  75  | 
  76  | async assertionwhencourseadded(){
  77  |   await expect(this.page.getByText('Course added.')).toBeVisible()
  78  | }
  79  | 
  80  | 
  81  | 
  82  | async deletecourse(coursename) {
  83  |   const courseForm = this.page.locator(
  84  |     `form.item:has(strong:text-is("${coursename}"))`
  85  |   );
  86  | 
  87  |   await expect(courseForm).toHaveCount(1)
  88  | 
  89  |   this.page.once('dialog', dialog => dialog.accept())
  90  |   await courseForm.getByRole('button', { name: 'Delete' }).click()
  91  | 
> 92  |   await expect(this.page.getByText('Course deleted.')).toBeVisible()
      |                                                        ^ Error: expect(locator).toBeVisible() failed
  93  | }
  94  | 
  95  | 
  96  | 
  97  | async placementsection(){
  98  |   await this.placementsbtn.click()
  99  |   await this.studentnamefld.fill('Nabhan')
  100 |   await this.companynamefld.fill('Camerin')
  101 |   await this.designationfld.fill('Software Tester')
  102 |       await this.choosephoto.setInputFiles('util/Screenshot (4).png')
  103 |       await this.uploadplacementbtn.click()
  104 | }
  105 | 
  106 | 
  107 | 
  108 | 
  109 | async assertionwhenplacementadded(){
  110 |   await expect(this.page.getByText('Placement added.')).toBeVisible()
  111 | }
  112 | 
  113 | 
  114 | 
  115 | async deleteplacement(studentname) {
  116 |   const placementtag = this.page.getByText(studentname, { exact: true }).locator('xpath=ancestor::*[.//button[normalize-space()="Delete"]][1]')
  117 | 
  118 |   await expect(placementtag).toHaveCount(1)
  119 | 
  120 |   this.page.once('dialog', dialog => dialog.accept())
  121 |   await placementtag.getByRole('button', { name: 'Delete' }).click()
  122 | 
  123 |  
  124 |   await expect(this.page.getByText(/placement deleted/i)).toBeVisible()
  125 | 
  126 | 
  127 |   await expect(this.page.getByText(studentname, { exact: true })).toHaveCount(0)
  128 | }
  129 | 
  130 | 
  131 | 
  132 | async testimonialssection(){
  133 |   await this.testimonialsbtn.click()
  134 |   await this.nametestifld.fill('Nabhan')
  135 |   await this.rolencompnyfld.fill('Software Tester,Camerin')
  136 |       await this.choosevideo.setInputFiles('util/WhatsApp Video 2026-09-07 at 6.46.27 PM.mp4')
  137 |       await this.utubelink.fill('https://youtube.com/shorts/cKom7cJxaow?si=al_4W4ggX_efy3Vh')
  138 |       await this.uthumpnail.setInputFiles('util/Screenshot (27).png')
  139 |       await this.uploadtestimonialbtn.click()
  140 | }
  141 | 
  142 | 
  143 | 
  144 | async assertionwhenplacementadded(){
  145 |   await expect(this.page.getByText('Testimonial added.')).toBeVisible()
  146 | }
  147 | 
  148 | 
  149 | 
  150 | async deletetestimonial(testname){
  151 |   const testimonialtag = this.page.locator('form.item').filter({ has: this.page.getByText(testname, { exact: true }) })
  152 | 
  153 |   await expect(testimonialtag).toHaveCount(1)
  154 | 
  155 |   this.page.once('dialog',dialog => dialog.accept())
  156 |   await testimonialtag.getByRole('button',{name :'Delete'}).click()
  157 | 
  158 |   await expect(this.page.getByText(/Testimonial deleted/i)).toBeVisible()
  159 | 
  160 |   await expect(this.page.getByText(testname, {exact :true})).toHaveCount(0)
  161 | }
  162 | 
  163 | 
  164 | 
  165 | async hiringpartnersection(){
  166 |   await this.hiringpartnersbtn.click()
  167 |   await this.cpmnynamepartner.fill('CAMERIN GROUP')
  168 |       await this.chooselogo.setInputFiles('util/Screenshot (7).png')
  169 |       await this.addpartnerbtn.click()
  170 | 
  171 | 
  172 | }
  173 | 
  174 | 
  175 | async assertionwhenpartneradded(){
  176 |   await expect(this.page.getByText('Hiring partner added.')).toBeVisible()
  177 | }
  178 | 
  179 | 
  180 | async deletepartner(partnername){
  181 |   const partnertag = this.page.locator('form.item').filter({ has: this.page.getByText(partnername, { exact: true }) })
  182 | 
  183 |   await expect(partnertag).toHaveCount(1)
  184 | 
  185 |   this.page.once('dialog',dialog => dialog.accept())
  186 |   await partnertag.getByRole('button',{name :'Remove'}).click()
  187 | 
  188 |   await expect(this.page.getByText(/Partner removed/i)).toBeVisible()
  189 | 
  190 |   await expect(this.page.getByText(partnername, {exact :true})).toHaveCount(0)
  191 | }
  192 | 
```
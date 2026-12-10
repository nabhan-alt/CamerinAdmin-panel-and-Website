# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanel.spec.js >> adminpanel login with validpassword
- Location: tests\camerinAdminpanel.spec.js:5:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {test,expect } from '@playwright/test'
  2  | export class Adminpanelentry{constructor(page){
  3  |     this.page=page
  4  |     this.passwordfield=page.locator('//input[@name="password"]')
  5  |     this.signinbutton=page.locator('//button[@class="btn"]')
  6  |     this.uploadbtn=page.getByRole('button',{name :'Upload placement'})
  7  |     this.courses1sec=page.locator('//a[@href="?tab=courses"]')
  8  |     this.cousetitlefield=page.locator('//input[@name="title"]')
  9  |     this.coursedurationfld=page.locator('//input[@name="duration"]')
  10 |     this.coursegroup=page.locator('//input[@name="group"]')
  11 |     this.chooseimage=page.locator('//input[@type="file"]')
  12 |     this.description=page.locator('//textarea[@name="description"]')
  13 |     this.uploadcoursebtn=page.getByRole('button',{name :'Upload course'})
  14 | 
  15 |     
  16 | 
  17 | }
  18 | async navigation(){
  19 |  await this.page.goto('https://lxv.co.in/camerin-site/admin.php')
  20 | }
  21 | async passdata(validpassword){
  22 | await this.passwordfield.fill(validpassword)
  23 | await this.signinbutton.click()
  24 | 
  25 | }
  26 | async assertiontosignedin(){
  27 |    await expect(this.uploadbtn).toBeVisible()
  28 | }
  29 | async coursection(){
  30 |       await this.courses1sec.click()
> 31 |       await this.cousetitlefield.fill('Software Testing')
     |                                  ^ Error: locator.fill: Target page, context or browser has been closed
  32 |       await this.coursedurationfld.fill('3 months')
  33 |       await this.coursegroup.fill('IT & AI')
  34 |       await this.chooseimage.setInputFiles('util/Screenshot (1).png')
  35 |       await this.description.fill('i am currecntly making a move to be an intern here')
  36 |       await this.uploadcoursebtn.click()
  37 | 
  38 | }
  39 | 
  40 | 
  41 | async assertionwhencourseadded(){
  42 |   await expect(this.page.getByText('Course added.')).toBeVisible()
  43 | }
  44 | 
  45 | async deletecourse(coursename) {
  46 |   const courseForm = this.page.locator(
  47 |     `form.item:has(strong:text-is("${coursename}"))`
  48 |   );
  49 | 
  50 |   await expect(courseForm).toHaveCount(1);
  51 | 
  52 |   this.page.once('dialog', dialog => dialog.accept());
  53 |   await courseForm.getByRole('button', { name: 'Delete' }).click();
  54 | 
  55 |   await expect(this.page.getByText('Course deleted.')).toBeVisible();
  56 | }
  57 | }
  58 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanel.spec.js >> adminpanel login with validpassword
- Location: tests\camerinAdminpanel.spec.js:5:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('form.item:has(strong:text-is("Software Testing"))')
Expected: 1
Received: 8
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('form.item:has(strong:text-is("Software Testing"))') with timeout 5000ms
  - waiting for locator('form.item:has(strong:text-is("Software Testing"))')
    14 × locator resolved to 8 elements
       - unexpected value "8"

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - banner [ref=f3e2]:
    - strong [ref=f3e3]: Camerin admin
    - navigation [ref=f3e4]:
      - link "Courses" [ref=f3e5] [cursor=pointer]:
        - /url: "?tab=courses"
      - link "Placements" [ref=f3e6] [cursor=pointer]:
        - /url: "?tab=placements"
      - link "Testimonials" [ref=f3e7] [cursor=pointer]:
        - /url: "?tab=testimonials"
      - link "Hiring partners" [ref=f3e8] [cursor=pointer]:
        - /url: "?tab=partners"
      - link "Hero photo" [ref=f3e9] [cursor=pointer]:
        - /url: "?tab=hero"
      - link "Enquiries (0)" [ref=f3e10] [cursor=pointer]:
        - /url: "?tab=leads"
    - generic [ref=f3e11]:
      - link "View site" [ref=f3e12] [cursor=pointer]:
        - /url: index.php
      - text: ·
      - link "Log out" [ref=f3e13] [cursor=pointer]:
        - /url: "?logout=1"
  - main [ref=f3e14]:
    - paragraph [ref=f3e15]: Course added.
    - generic [ref=f3e16]:
      - heading "Add course" [level=2] [ref=f3e17]
      - generic [ref=f3e18]:
        - generic [ref=f3e19]:
          - text: Course title
          - textbox "Course title" [ref=f3e20]:
            - /placeholder: e.g. Python Full Stack Development
        - generic [ref=f3e21]:
          - text: Duration
          - textbox "Duration" [ref=f3e22]:
            - /placeholder: e.g. 6 months
        - generic [ref=f3e23]:
          - text: Group (courses with the same group slide together)
          - combobox "Group (courses with the same group slide together)" [ref=f3e24]
        - generic [ref=f3e25]:
          - text: Icon (JPG / PNG / WebP, max 5 MB, square works best)
          - button "Icon (JPG / PNG / WebP, max 5 MB, square works best)" [ref=f3e26]
        - generic [ref=f3e27]:
          - text: Description (max 400 characters)
          - textbox "Description (max 400 characters)" [ref=f3e28]
        - button "Upload course" [ref=f3e29] [cursor=pointer]
      - paragraph [ref=f3e30]: Courses show on the homepage in the order added, in one sliding row per group.
    - heading "Courses (12)" [level=2] [ref=f3e31]
    - generic [ref=f3e32]:
      - generic [ref=f3e33]:
        - generic [ref=f3e34]:
          - strong [ref=f3e35]: Python Full Stack Development
          - text: 6 monthIT & AI
        - button "Delete" [ref=f3e36] [cursor=pointer]
      - generic [ref=f3e37]:
        - generic [ref=f3e38]:
          - strong [ref=f3e39]: test2
          - text: 4 monthHospital Administer
        - button "Delete" [ref=f3e40] [cursor=pointer]
      - generic [ref=f3e41]:
        - generic [ref=f3e42]:
          - strong [ref=f3e43]: Test3
          - text: 6monthIT & AI
        - button "Delete" [ref=f3e44] [cursor=pointer]
      - generic [ref=f3e45]:
        - generic [ref=f3e46]:
          - strong [ref=f3e47]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e48] [cursor=pointer]
      - generic [ref=f3e49]:
        - generic [ref=f3e50]:
          - strong [ref=f3e51]: software testing
          - text: 3 monthsIT OFFICES
        - button "Delete" [ref=f3e52] [cursor=pointer]
      - generic [ref=f3e53]:
        - generic [ref=f3e54]:
          - strong [ref=f3e55]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e56] [cursor=pointer]
      - generic [ref=f3e57]:
        - generic [ref=f3e58]:
          - strong [ref=f3e59]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e60] [cursor=pointer]
      - generic [ref=f3e61]:
        - generic [ref=f3e62]:
          - strong [ref=f3e63]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e64] [cursor=pointer]
      - generic [ref=f3e65]:
        - generic [ref=f3e66]:
          - strong [ref=f3e67]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e68] [cursor=pointer]
      - generic [ref=f3e69]:
        - generic [ref=f3e70]:
          - strong [ref=f3e71]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e72] [cursor=pointer]
      - generic [ref=f3e73]:
        - generic [ref=f3e74]:
          - strong [ref=f3e75]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e76] [cursor=pointer]
      - generic [ref=f3e77]:
        - generic [ref=f3e78]:
          - strong [ref=f3e79]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f3e80] [cursor=pointer]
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
  31 |       await this.cousetitlefield.fill('Software Testing')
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
> 50 |   await expect(courseForm).toHaveCount(1);
     |                            ^ Error: expect(locator).toHaveCount(expected) failed
  51 | 
  52 |   this.page.once('dialog', dialog => dialog.accept());
  53 |   await courseForm.getByRole('button', { name: 'Delete' }).click();
  54 | 
  55 |   await expect(this.page.getByText('Course deleted.')).toBeVisible();
  56 | }
  57 | }
  58 | 
```
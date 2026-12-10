# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanel.spec.js >> click placements>upload placement>delete placement
- Location: tests\camerinAdminpanel.spec.js:20:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator: internal:text="Nabhan"s >> /html/body/main/div/form[1]/button
Expected: 1
Error: Unexpected token "/" while parsing css selector "/html/body/main/div/form[1]/button". Did you mean to CSS.escape it?

Call log:
  - Expect "toHaveCount" internal:text="Nabhan"s >> /html/body/main/div/form[1]/button with timeout 5000ms
  - waiting for internal:text="Nabhan"s >> /html/body/main/div/form[1]/button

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
    - paragraph [ref=f3e15]: Placement added.
    - generic [ref=f3e16]:
      - heading "Add placement" [level=2] [ref=f3e17]
      - generic [ref=f3e18]:
        - generic [ref=f3e19]:
          - text: Student name
          - textbox "Student name" [ref=f3e20]
        - generic [ref=f3e21]:
          - text: Company
          - textbox "Company" [ref=f3e22]:
            - /placeholder: e.g. Accenture
        - generic [ref=f3e23]:
          - text: Designation
          - textbox "Designation" [ref=f3e24]:
            - /placeholder: e.g. Python Developer
        - generic [ref=f3e25]:
          - text: Photo (JPG / PNG / WebP, max 5 MB, portrait works best)
          - button "Photo (JPG / PNG / WebP, max 5 MB, portrait works best)" [ref=f3e26]
        - button "Upload placement" [ref=f3e27] [cursor=pointer]
    - heading "Placements (4)" [level=2] [ref=f3e28]
    - generic [ref=f3e29]:
      - generic [ref=f3e30]:
        - generic [ref=f3e31]:
          - strong [ref=f3e32]: Nabhan
          - text: Software TesterCamerin
        - button "Delete" [ref=f3e33] [cursor=pointer]
      - generic [ref=f3e34]:
        - generic [ref=f3e35]:
          - strong [ref=f3e36]: Nabhan
          - text: Software TesterCamerin
        - button "Delete" [ref=f3e37] [cursor=pointer]
      - generic [ref=f3e38]:
        - generic [ref=f3e39]:
          - strong [ref=f3e40]: Test2
          - text: Data AnlystTest2
        - button "Delete" [ref=f3e41] [cursor=pointer]
      - generic [ref=f3e42]:
        - generic [ref=f3e43]:
          - strong [ref=f3e44]: test1
          - text: Python Developertest2
        - button "Delete" [ref=f3e45] [cursor=pointer]
```

# Test source

```ts
  1  | import {test,expect } from '@playwright/test'
  2  | export class Adminpanelentry{constructor(page){
  3  |     this.page=page
  4  |     this.passwordfield=page.locator('//input[@name="password"]')
  5  |     this.signinbutton=page.locator('//button[@class="btn"]')
  6  |     this.uploadplacementbtn=page.getByRole('button',{name :'Upload placement'})
  7  |     this.courses1sec=page.locator('//a[@href="?tab=courses"]')
  8  |     this.cousetitlefield=page.locator('//input[@name="title"]')
  9  |     this.coursedurationfld=page.locator('//input[@name="duration"]')
  10 |     this.coursegroup=page.locator('//input[@name="group"]')
  11 |     this.chooseimage=page.locator('//input[@type="file"]')
  12 |     this.description=page.locator('//textarea[@name="description"]')
  13 |     this.uploadcoursebtn=page.getByRole('button',{name :'Upload course'})
  14 |     this.placementsbtn=page.locator('//a[@href="?tab=placements"]')
  15 |     this.studentnamefld=page.locator('//input[@name="name"]')
  16 |     this.companynamefld=page.locator('//input[@name="company"]')
  17 |     this.designationfld=page.locator('//input[@name="role"]')
  18 |     this.choosephoto=page.locator('//input[@name="photo"]')
  19 | }
  20 | async navigation(){
  21 |  await this.page.goto('https://lxv.co.in/camerin-site/admin.php')
  22 | }
  23 | async passdata(validpassword){
  24 | await this.passwordfield.fill(validpassword)
  25 | await this.signinbutton.click()
  26 | 
  27 | }
  28 | async assertiontosignedin(){
  29 |    await expect(this.uploadplacementbtn).toBeVisible()
  30 | }
  31 | async coursection(){
  32 |       await this.courses1sec.click()
  33 |       await this.cousetitlefield.fill('Software Testing')
  34 |       await this.coursedurationfld.fill('3 months')
  35 |       await this.coursegroup.fill('IT & AI')
  36 |       await this.chooseimage.setInputFiles('util/Screenshot (1).png')
  37 |       await this.description.fill('i am currecntly making a move to be an intern here')
  38 |       await this.uploadcoursebtn.click()
  39 | 
  40 | }
  41 | 
  42 | 
  43 | async assertionwhencourseadded(){
  44 |   await expect(this.page.getByText('Course added.')).toBeVisible()
  45 | }
  46 | 
  47 | async deletecourse(coursename) {
  48 |   const courseForm = this.page.locator(
  49 |     `form.item:has(strong:text-is("${coursename}"))`
  50 |   );
  51 | 
  52 |   await expect(courseForm).toHaveCount(1);
  53 | 
  54 |   this.page.once('dialog', dialog => dialog.accept());
  55 |   await courseForm.getByRole('button', { name: 'Delete' }).click();
  56 | 
  57 |   await expect(this.page.getByText('Course deleted.')).toBeVisible();
  58 | }
  59 | async placementsection(){
  60 |   await this.placementsbtn.click()
  61 |   await this.studentnamefld.fill('Nabhan')
  62 |   await this.companynamefld.fill('Camerin')
  63 |   await this.designationfld.fill('Software Tester')
  64 |       await this.choosephoto.setInputFiles('util/Screenshot (4).png')
  65 |       await this.uploadplacementbtn.click()
  66 | }
  67 | async assertionwhenplacementadded(){
  68 |   await expect(this.page.getByText('Placement added.')).toBeVisible()
  69 | }
  70 | 
  71 | async deleteplacement(studentname) {
  72 |   const placementtag = this.page.getByText(studentname, { exact: true }).locator('/html/body/main/div/form[1]/button');
  73 | 
> 74 |   await expect(placementtag).toHaveCount(1);
     |                              ^ Error: expect(locator).toHaveCount(expected) failed
  75 | 
  76 |   this.page.once('dialog', dialog => dialog.accept());
  77 |   await placementtag.getByRole('button', { name: 'Delete' }).click();
  78 | 
  79 |  
  80 |   await expect(this.page.getByText(/placement deleted/i)).toBeVisible();
  81 | 
  82 | 
  83 |   await expect(this.page.getByText(studentname, { exact: true })).toHaveCount(0);
  84 | }
  85 | }
  86 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanelpositivetestcases.spec.js >> testimonial>upload testimonial>delete testimonial
- Location: tests\camerinAdminpanelpositivetestcases.spec.js:32:1

# Error details

```
ReferenceError: dialog is not defined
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
    - paragraph [ref=f3e15]: Testimonial added.
    - generic [ref=f3e16]:
      - heading "Add testimonial video" [level=2] [ref=f3e17]
      - generic [ref=f3e18]:
        - generic [ref=f3e19]:
          - text: Student name
          - textbox "Student name" [ref=f3e20]
        - generic [ref=f3e21]:
          - text: Role / company
          - textbox "Role / company" [ref=f3e22]:
            - /placeholder: e.g. Software Developer, Infosys
        - generic [ref=f3e23]:
          - text: Video file (MP4 / WebM, max 60 MB, vertical reels work best)
          - button "Video file (MP4 / WebM, max 60 MB, vertical reels work best)" [ref=f3e24]
        - generic [ref=f3e25]:
          - text: …or YouTube link
          - textbox "…or YouTube link" [ref=f3e26]:
            - /placeholder: https://youtube.com/shorts/…
        - generic [ref=f3e27]:
          - text: Thumbnail (optional, JPG / PNG / WebP)
          - button "Thumbnail (optional, JPG / PNG / WebP)" [ref=f3e28]
        - button "Upload testimonial" [ref=f3e29] [cursor=pointer]
      - paragraph [ref=f3e30]:
        - text: Use one of video file or YouTube link. Large videos also need
        - code [ref=f3e31]: upload_max_filesize
        - text: and
        - code [ref=f3e32]: post_max_size
        - text: raised in php.ini.
    - heading "Testimonials (1)" [level=2] [ref=f3e33]
    - generic [ref=f3e35]:
      - generic [ref=f3e36]:
        - strong [ref=f3e37]: Nabhan
        - text: Software Tester,CamerinYouTube
      - button "Delete" [ref=f3e38] [cursor=pointer]
```

# Test source

```ts
  12  |     this.chooseimage=page.locator('//input[@type="file"]')
  13  |     this.description=page.locator('//textarea[@name="description"]')
  14  |     this.uploadcoursebtn=page.getByRole('button',{name :'Upload course'})
  15  |     this.placementsbtn=page.locator('//a[@href="?tab=placements"]')
  16  |     this.studentnamefld=page.locator('//input[@name="name"]')
  17  |     this.companynamefld=page.locator('//input[@name="company"]')
  18  |     this.designationfld=page.locator('//input[@name="role"]')
  19  |     this.choosephoto=page.locator('//input[@name="photo"]')
  20  |     this.testimonialsbtn=page.locator('//a[@href="?tab=testimonials"]')
  21  |     this.nametestifld=page.locator('//input[@name="name"]')
  22  |     this.rolencompnyfld=page.locator('//input[@name="role"]')
  23  |     this.choosevideo=page.locator('//input[@name="video"]')
  24  |     this.utubelink=page.locator('//input[@name="youtube"]')
  25  |     this.uthumpnail=page.locator('//input[@name="poster"]')
  26  |     this.uploadtestimonialbtn=page.getByRole('button',{name :'Upload testimonial'})
  27  | 
  28  | 
  29  | }
  30  | async navigation(){
  31  |  await this.page.goto('https://lxv.co.in/camerin-site/admin.php')
  32  | }
  33  | async passdata(validpassword){
  34  | await this.passwordfield.fill(validpassword)
  35  | await this.signinbutton.click()
  36  | 
  37  | }
  38  | async assertiontosignedin(){
  39  |    await expect(this.uploadplacementbtn).toBeVisible()
  40  | }
  41  | async coursection(){
  42  |       await this.courses1sec.click()
  43  |       await this.cousetitlefield.fill('Software Testing')
  44  |       await this.coursedurationfld.fill('3 months')
  45  |       await this.coursegroup.fill('IT & AI')
  46  |       await this.chooseimage.setInputFiles('util/Screenshot (1).png')
  47  |       await this.description.fill('i am currecntly making a move to be an intern here')
  48  |       await this.uploadcoursebtn.click()
  49  | 
  50  | }
  51  | 
  52  | 
  53  | async assertionwhencourseadded(){
  54  |   await expect(this.page.getByText('Course added.')).toBeVisible()
  55  | }
  56  | 
  57  | async deletecourse(coursename) {
  58  |   const courseForm = this.page.locator(
  59  |     `form.item:has(strong:text-is("${coursename}"))`
  60  |   );
  61  | 
  62  |   await expect(courseForm).toHaveCount(1)
  63  | 
  64  |   this.page.once('dialog', dialog => dialog.accept())
  65  |   await courseForm.getByRole('button', { name: 'Delete' }).click()
  66  | 
  67  |   await expect(this.page.getByText('Course deleted.')).toBeVisible()
  68  | }
  69  | async placementsection(){
  70  |   await this.placementsbtn.click()
  71  |   await this.studentnamefld.fill('Nabhan')
  72  |   await this.companynamefld.fill('Camerin')
  73  |   await this.designationfld.fill('Software Tester')
  74  |       await this.choosephoto.setInputFiles('util/Screenshot (4).png')
  75  |       await this.uploadplacementbtn.click()
  76  | }
  77  | async assertionwhenplacementadded(){
  78  |   await expect(this.page.getByText('Placement added.')).toBeVisible()
  79  | }
  80  | 
  81  | async deleteplacement(studentname) {
  82  |   const placementtag = this.page.getByText(studentname, { exact: true }).locator('xpath=ancestor::*[.//button[normalize-space()="Delete"]][1]')
  83  | 
  84  |   await expect(placementtag).toHaveCount(1)
  85  | 
  86  |   this.page.once('dialog', dialog => dialog.accept())
  87  |   await placementtag.getByRole('button', { name: 'Delete' }).click()
  88  | 
  89  |  
  90  |   await expect(this.page.getByText(/placement deleted/i)).toBeVisible()
  91  | 
  92  | 
  93  |   await expect(this.page.getByText(studentname, { exact: true })).toHaveCount(0)
  94  | }
  95  | async testimonialssection(){
  96  |   await this.testimonialsbtn.click()
  97  |   await this.nametestifld.fill('Nabhan')
  98  |   await this.rolencompnyfld.fill('Software Tester,Camerin')
  99  |       await this.choosevideo.setInputFiles('util/WhatsApp Video 2026-09-07 at 6.46.27 PM.mp4')
  100 |       await this.utubelink.fill('https://youtube.com/shorts/cKom7cJxaow?si=al_4W4ggX_efy3Vh')
  101 |       await this.uthumpnail.setInputFiles('util/Screenshot (27).png')
  102 |       await this.uploadtestimonialbtn.click()
  103 | }
  104 | async assertionwhenplacementadded(){
  105 |   await expect(this.page.getByText('Testimonial added.')).toBeVisible()
  106 | }
  107 | async deletetestimonial(testname){
  108 |   const testimonialtag = this.page.locator('form.item').filter({ has: this.page.getByText(testname, { exact: true }) })
  109 | 
  110 |   await expect(testimonialtag).toHaveCount(1)
  111 | 
> 112 |   this.page.once('dialog',dialog.accept())
      |                           ^ ReferenceError: dialog is not defined
  113 |   await testimonialtag.getByRole('button',{name :'Delete'}).click()
  114 | 
  115 |   await expect(this.page.getByText(/Testimonial deleted/i)).toBeVisible()
  116 | 
  117 |   await expect(this.page.getByText(testname, {exact :true})).toHaveCount(0)
  118 | }
  119 | }
  120 | 
```
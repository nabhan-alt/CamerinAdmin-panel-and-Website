# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinwebsite.spec.js >> all links on the page are working
- Location: tests\camerinwebsite.spec.js:36:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
```

# Test source

```ts
  18  |         this.internshipbtn=this.page.getByRole('link', { name: 'Internship', exact: true })
  19  |         this.contactbtn=this.page.getByRole('link', { name: 'Contact' })
  20  |         this.pythonlink=this.page.getByRole('link', { name: 'Python Full Stack' })
  21  |         this.datasc=this.page.getByRole('link', { name: 'Data Science & ML' })
  22  |         this.datanlyts=this.page.getByRole('link', { name: 'Data Analytics with AI' })
  23  |         this.genai=this.page.getByRole('link', { name: 'Generative & Agentic AI' })
  24  |         this.softstng=this.page.getByRole('link', { name: 'Software Testing' })
  25  |         this.hospadmin=this.page.getByRole('link', { name: 'Hospital Administration' })
  26  |         this.aboutusbtn=this.page.getByRole('link', { name: 'About us' })
  27  |         this.coursesbtn=this.page.getByRole('link', { name: 'Courses', exact: true })
  28  |         this.placementsbtn=this.page.getByRole('link', { name: 'Placements' })
  29  |         this.whycamerinbtn=this.page.getByRole('link', { name: 'Why Camerin' })
  30  |         this.successstrbtn=this.page.getByRole('link', { name: 'Success stories' })
  31  |         this.blogsbtn=this.page.getByRole('link', { name: 'Blogs' })
  32  |         this.enquireabtinternshipsbtn=this.page.getByRole('link', { name: 'Enquire about internships' })
  33  |         this.facebookbtn=this. page.getByRole('link', { name: 'Facebook' })
  34  |         this.instabtn=this.page.getByRole('link', { name: 'Instagram' })
  35  |         this.linkedinbtn=this.page.getByRole('link', { name: 'LinkedIn' })
  36  |         this.utubebtn=this.page.getByRole('link', { name: 'YouTube' })
  37  |         this.whtspbtn=this.page.getByRole('link', { name: 'WhatsApp' })
  38  |     
  39  |    
  40  |     }
  41  | 
  42  |     async navigatetoapp() {
  43  |         await this.page.goto('https://lxv.co.in/camerin-site/index.php#top')
  44  |          await this.closebtn.click()
  45  |     }
  46  | 
  47  |     async bookfreecouncil() {
  48  |         await this.bookfreecouncilbtn.click()
  49  |         await expect(this.dialog).toBeVisible()
  50  | 
  51  |         await this.namebox.fill('Nabhan')
  52  |         await this.coursebox.selectOption('Python Full Stack Development')
  53  |         await this.numberbox.fill('9562492046')
  54  |         await this.reqcallbtn.click()
  55  | 
  56  |         await expect(this.page.getByText('Thank you. We will call you')).toBeVisible()
  57  |     }
  58  | 
  59  |     async explorecourse(){
  60  |         await this.explorecoursebtn.click()
  61  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  62  |         await this.enqrnowbtn.click()
  63  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#enquire')
  64  |     }
  65  | 
  66  | 
  67  |     async sendenqrybtnclick(){
  68  |         await this.sendenqrybtn.click()
  69  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#enquire')
  70  |     }
  71  | 
  72  |     async homebtnfunction(){
  73  |          await this.homebtn.click()
  74  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#top')
  75  |          await this.aboutbtn.click()
  76  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#about')
  77  |          await this.internshipbtn.click()
  78  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#internship')
  79  |          await this.contactbtn.click()
  80  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#contact')
  81  |         
  82  |     }
  83  | 
  84  |     async popularcourseslinks(){
  85  |         await this.pythonlink.click()
  86  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  87  |         await this.datasc.click()
  88  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  89  |         await this.datanlyts.click()
  90  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  91  |         await this.genai.click()
  92  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  93  |         await this.softstng.click()
  94  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  95  |         await this.hospadmin.click()
  96  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  97  | 
  98  | 
  99  | 
  100 |     }
  101 | 
  102 |     async quicklinksfunction(){
  103 |         await this.aboutusbtn.click()
  104 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#about')
  105 |         await this.coursesbtn.click()
  106 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  107 |         await this.placementsbtn.click()
  108 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#placements')
  109 |         await this.whycamerinbtn.click()
  110 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#why')
  111 |         await this.successstrbtn.click()
  112 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#stories')
  113 |         await this.blogsbtn.click()
  114 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#blogs')
  115 |     }
  116 |     
  117 | async enquireabtinternshipfunction(){
> 118 |     await this.enquireabtinternshipsbtn.click()
      |                                         ^ Error: locator.click: Target page, context or browser has been closed
  119 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#contact')
  120 |     await this.facebookbtn.click()
  121 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  122 |          await this.closebtn.click()
  123 |     await this.instabtn.click()
  124 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  125 |          await this.closebtn.click()
  126 |     await this.linkedinbtn.click()
  127 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  128 |          await this.closebtn.click()
  129 |     await this.utubebtn.click()
  130 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#') 
  131 |          await this.closebtn.click()
  132 |     await this.whtspbtn.click()
  133 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  134 |          await this.closebtn.click()
  135 | 
  136 | 
  137 | }
  138 | 
  139 | 
  140 | 
  141 | }
```
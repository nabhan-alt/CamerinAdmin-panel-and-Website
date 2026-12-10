# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinwebsite.spec.js >> Book free counciling with valid data
- Location: tests\camerinwebsite.spec.js:5:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: 'Get a free career counselling' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('dialog', { name: 'Get a free career counselling' }) with timeout 5000ms
  - waiting for getByRole('dialog', { name: 'Get a free career counselling' })

```

```yaml
- banner:
  - link "Camerin.":
    - /url: "#top"
  - navigation "Main navigation":
    - link "Home":
      - /url: "#top"
    - link "About":
      - /url: "#about"
    - link "Internship":
      - /url: "#internship"
    - link "Contact":
      - /url: "#contact"
- main:
  - heading "Kerala's No. 1 MNC specialist. Best software training institute. Upskill courses. 100% placement guarantee courses." [level=1]:
    - text: Kerala's No. 1
    - emphasis: MNC specialist
    - text: Best software training
    - emphasis: institute
    - text: Upskill
    - emphasis: courses
    - text: 100% placement guarantee
    - emphasis: courses
  - paragraph: Become a Python Developer Data Analyst AI Engineer Software Tester Digital Marketer HR Professional
  - paragraph: 11,000+ placements, 100% assurance, 10+ years of industry experience, MNC-focused training and 24×7 life support.
  - link "Book free counselling":
    - /url: "#enquire"
  - link "Explore courses":
    - /url: "#courses"
  - img "Camerin students group photo"
  - paragraph: 11,000+ placements | 100% assurance | 10+ years of industry experience | MNC-focused training and 24×7 life support.
  - text: 11,000+ Students trained 100+ Hiring companies 10+ Years of experience 100% Placement assurance
  - heading "Our recent placements" [level=2]
  - paragraph: Real students, real offers from real companies.
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - article:
    - img "Test2"
    - heading "Test2" [level=3]
    - paragraph: Data Anlyst
    - text: Test2
  - article:
    - img "test1"
    - heading "test1" [level=3]
    - paragraph: Python Developer
    - text: test2
  - heading "Our hiring partners" [level=2]
  - paragraph: Companies that hire Camerin students.
  - img "Stratovaconsulting"
  - img "demosite"
  - img "demosite2"
  - heading "Welcome to Camerin Group" [level=2]
  - paragraph: "Two companies, one goal: connecting skilled people with real technology careers."
  - article:
    - heading "Camerin Edutech" [level=3]
    - paragraph: Kerala's No. 1 MNC-specialist IT training institution, offering industry-oriented, AI-integrated courses, expert mentorship, practical training, live projects, internships and placement assistance. With 10+ years of experience, 11,000+ students trained and 100+ hiring companies, Camerin turns learning into successful professional journeys.
  - article:
    - heading "Camerin Innovate" [level=3]
    - paragraph: A leading IT solutions and software development company based in Infopark, Kochi. Specialising in Healthcare IT, Hospital Information Systems (HIS), Clinical Management Systems, HRM, CRM, KOT, Kiosk solutions, web and mobile app development, digital marketing and brand development, delivering customised technology solutions for digital transformation, efficiency and innovation.
  - heading "Explore our courses" [level=2]
  - paragraph: Upgrade your skills. Build your future. From software development and AI to data science, digital marketing, software testing and healthcare management, pick the programme that matches your goal.
  - heading "IT & AI" [level=3]
  - article:
    - text: "01"
    - heading "Python Full Stack Development" [level=4]
    - paragraph: 6 month
    - paragraph: jglsdjfasdnfnsldnflsdf
    - link "Enquire now":
      - /url: "#enquire"
  - article:
    - text: "02"
    - heading "Test3" [level=4]
    - paragraph: 6month
    - paragraph: dasfasasdfasdff asfasfasdf
    - link "Enquire now":
      - /url: "#enquire"
  - heading "Hospital Administer" [level=3]
  - article:
    - text: "01"
    - heading "test2" [level=4]
    - paragraph: 4 month
    - paragraph: ggggjgvfulhljhjihk
    - link "Enquire now":
      - /url: "#enquire"
  - heading "Why Camerin?" [level=2]
  - paragraph: Eight career-development and placement-support features built into every course.
  - article:
    - heading "Aptitude training" [level=3]
    - paragraph: Dedicated aptitude sessions every Saturday cover logical reasoning, quantitative aptitude and problem-solving, the same skills companies test in recruitment.
  - article:
    - heading "Communication & soft skills" [level=3]
    - paragraph: Training in verbal communication, presentation and interpersonal skills. Online students get their own dedicated online sessions.
  - article:
    - heading "MNC coding & technical preparation" [level=3]
    - paragraph: Coding practice, programming challenges and company-oriented assessment preparation based on what MNCs actually ask.
  - article:
    - heading "Initial mock interview & MNC eligibility check" [level=3]
    - paragraph: Our technical and placement teams assess your skills and interview readiness. Eligible students are shortlisted for the dedicated MNC placement track.
  - article:
    - heading "Company applications & placement opportunities" [level=3]
    - paragraph: The placement team finds relevant openings and supports eligible students in applying, matched to qualifications, skills and career interests.
  - article:
    - heading "Technical assessments & practical interview prep" [level=3]
    - paragraph: Machine tests, coding assessments, hackathon preparation, technical mock interviews and problem-solving exercises.
  - article:
    - heading "Company-specific interview preparation" [level=3]
    - paragraph: Before each interview, focused preparation using previous questions, assessment patterns and interview experiences, then mock rounds.
  - article:
    - heading "Location-based placement assistance" [level=3]
    - paragraph: Guidance towards opportunities in Kerala, other Indian states and abroad, based on your location preference and company requirements.
  - heading "Internship opportunities" [level=2]
  - paragraph: Build practical experience through industry-oriented learning, live projects and internship opportunities as part of your career journey.
  - list:
    - listitem: Live projects
    - listitem: Expert mentorship
    - listitem: Industry-oriented training
    - listitem: Placement assistance
  - link "Enquire about internships":
    - /url: "#contact"
  - heading "Your journey to an MNC" [level=2]
  - list:
    - listitem:
      - text: "1"
      - heading "Join your course" [level=3]
      - paragraph: Start industry-oriented, AI-integrated training with expert mentors.
    - listitem:
      - text: "2"
      - heading "Build aptitude & communication" [level=3]
      - paragraph: Weekly aptitude sessions and soft-skills training.
    - listitem:
      - text: "3"
      - heading "Prepare for MNC coding rounds" [level=3]
      - paragraph: Coding practice, programming challenges and assessments.
    - listitem:
      - text: "4"
      - heading "Clear the mock interview" [level=3]
      - paragraph: Initial assessment decides your MNC eligibility.
    - listitem:
      - text: "5"
      - heading "Apply to companies" [level=3]
      - paragraph: The placement team coordinates your applications.
    - listitem:
      - text: "6"
      - heading "Prepare for each company" [level=3]
      - paragraph: Company-specific questions and mock interviews.
    - listitem:
      - text: "7"
      - heading "Get placed" [level=3]
      - paragraph: Attend interviews and join your MNC.
  - heading "Blogs & career insights" [level=2]
  - paragraph: Latest articles and career guidance.
  - link "Career guidance How to prepare for your first MNC interview Read article":
    - /url: "#"
    - text: Career guidance
    - heading "How to prepare for your first MNC interview" [level=3]
    - text: Read article
  - link "Placement tips Aptitude test basics every fresher should practise Read article":
    - /url: "#"
    - text: Placement tips
    - heading "Aptitude test basics every fresher should practise" [level=3]
    - text: Read article
  - link "Technology Why GenAI skills are now part of every developer role Read article":
    - /url: "#"
    - text: Technology
    - heading "Why GenAI skills are now part of every developer role" [level=3]
    - text: Read article
  - heading "Ready to get MNC-ready?" [level=2]
  - paragraph: Tell us which course interests you and our counsellor will call you back.
  - text: Name
  - textbox "Name"
  - text: Course
  - combobox "Course":
    - option "Select a course" [selected]
    - option "Python Full Stack Development"
    - option "Test3"
    - option "test2"
  - text: Phone number
  - textbox "Phone number"
  - button "Request a call back"
  - status
- contentinfo:
  - heading "Make smarter decisions for your future." [level=3]
  - paragraph: Talk to a Camerin counsellor about courses, fees and placement support.
  - link "Send enquiry":
    - /url: "#enquire"
  - link "Camerin.":
    - /url: "#top"
  - paragraph: Kerala's No. 1 MNC-specialist IT training institution, with 11,000+ students trained and 100+ hiring companies.
  - list:
    - listitem:
      - link "Facebook":
        - /url: "#"
    - listitem:
      - link "Instagram":
        - /url: "#"
    - listitem:
      - link "LinkedIn":
        - /url: "#"
    - listitem:
      - link "YouTube":
        - /url: "#"
    - listitem:
      - link "WhatsApp":
        - /url: "#"
  - navigation "Quick links":
    - heading "Quick links" [level=4]
    - link "About us":
      - /url: "#about"
    - link "Courses":
      - /url: "#courses"
    - link "Placements":
      - /url: "#placements"
    - link "Why Camerin":
      - /url: "#why"
    - link "Success stories":
      - /url: "#stories"
    - link "Blogs":
      - /url: "#blogs"
  - navigation "Popular courses":
    - heading "Popular courses" [level=4]
    - link "Python Full Stack":
      - /url: "#courses"
    - link "Data Science & ML":
      - /url: "#courses"
    - link "Data Analytics with AI":
      - /url: "#courses"
    - link "Generative & Agentic AI":
      - /url: "#courses"
    - link "Software Testing":
      - /url: "#courses"
    - link "Hospital Administration":
      - /url: "#courses"
  - heading "Contact us" [level=4]
  - paragraph:
    - img
    - text: Infopark, Kochi, Kerala
  - paragraph:
    - img
    - link "+91 00000 00000":
      - /url: tel:+910000000000
  - paragraph:
    - img
    - link "info@example.com":
      - /url: mailto:info@example.com
  - text: © 2026 Camerin Group. All rights reserved.
  - link "Privacy policy":
    - /url: "#"
  - link "Terms & conditions":
    - /url: "#"
  - link "Back to top":
    - /url: "#top"
    - img
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test'
  2   | 
  3   | export class Camerinwebpage {
  4   |     constructor(page) {
  5   |         this.page = page
  6   |         this.bookfreecouncilbtn = page.getByRole('link', { name: 'Book free counselling' })
  7   |         this.dialog = page.getByRole('dialog', { name: 'Get a free career counselling' })
  8   |         this.namebox = this.dialog.getByLabel('Name')
  9   |         this.coursebox = this.dialog.getByLabel('Course')
  10  |         this.numberbox= this.dialog.getByLabel('Phone number')
  11  |         this.reqcallbtn = this.dialog.getByRole('button', { name: 'Request a call back' })
  12  |         this.explorecoursebtn=this.page.getByRole('link', { name: 'Explore courses' })
  13  |         this.closebtn=this.page.getByRole('button', { name: 'Close' })
  14  |         this.enqrnowbtn=this.page.getByText('Enquire now').nth(3)
  15  |         this.sendenqrybtn=this.page.getByRole('link', { name: 'Send enquiry' })
  16  |         this.homebtn=this.page.getByRole('link', { name: 'Home' })
  17  |         this.aboutbtn=this.page.getByRole('link', { name: 'About', exact: true })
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
  44  |        await this.closebtn.click()
  45  |     }
  46  | 
  47  |     async bookfreecouncil() {
  48  |         await this.bookfreecouncilbtn.click()
  49  |          
> 50  |         await expect(this.dialog).toBeVisible()
      |                                   ^ Error: expect(locator).toBeVisible() failed
  51  |   
  52  |         await this.namebox.fill('Nabhan')
  53  |         await this.coursebox.selectOption('Python Full Stack Development')
  54  |         await this.numberbox.fill('9562492046')
  55  |         await this.reqcallbtn.click()
  56  | 
  57  |         await expect(this.page.getByText('Thank you. We will call you')).toBeVisible()
  58  |     }
  59  | 
  60  |     async explorecourse(){
  61  |         await this.explorecoursebtn.click()
  62  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  63  |         await this.enqrnowbtn.click()
  64  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#enquire')
  65  |     }
  66  | 
  67  | 
  68  |     async sendenqrybtnclick(){
  69  |         await this.sendenqrybtn.click()
  70  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#enquire')
  71  |     }
  72  | 
  73  |     async homebtnfunction(){
  74  |          await this.homebtn.click()
  75  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#top')
  76  |          await this.aboutbtn.click()
  77  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#about')
  78  |          await this.internshipbtn.click()
  79  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#internship')
  80  |          await this.contactbtn.click()
  81  |          await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#contact')
  82  |         
  83  |     }
  84  | 
  85  |     async popularcourseslinks(){
  86  |         await this.pythonlink.click()
  87  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  88  |         await this.datasc.click()
  89  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  90  |         await this.datanlyts.click()
  91  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  92  |         await this.genai.click()
  93  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  94  |         await this.softstng.click()
  95  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  96  |         await this.hospadmin.click()
  97  |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  98  | 
  99  | 
  100 | 
  101 |     }
  102 | 
  103 |     async quicklinksfunction(){
  104 |         await this.aboutusbtn.click()
  105 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#about')
  106 |         await this.coursesbtn.click()
  107 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#courses')
  108 |         await this.placementsbtn.click()
  109 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#placements')
  110 |         await this.whycamerinbtn.click()
  111 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#why')
  112 |         await this.successstrbtn.click()
  113 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#stories')
  114 |         await this.blogsbtn.click()
  115 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#blogs')
  116 |     }
  117 |     
  118 | 
  119 |     async verifySocialLink(button, expectedHost) {
  120 |   const context = this.page.context();
  121 | 
  122 |   const [newPage] = await Promise.all([
  123 |     context.waitForEvent('page', { timeout: 3000 }).catch(() => null),
  124 |     button.click(),
  125 |   ]);
  126 | 
  127 |   if (newPage) {
  128 |     // Icon opened a new tab
  129 |     await newPage.waitForLoadState();
  130 |     await expect(newPage).toHaveURL(new RegExp(expectedHost));
  131 |     await newPage.close();
  132 |   } else {
  133 |     // Icon navigated in the same tab
  134 |     await this.page.waitForURL(new RegExp(expectedHost), { timeout: 5000 });
  135 |     await this.page.goBack();
  136 |     await this.page.waitForLoadState();
  137 |   }
  138 | /*}
  139 | async enquireabtinternshipfunction(){
  140 |     await this.enquireabtinternshipsbtn.click()
  141 |         await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#contact')
  142 |     await this.facebookbtn.click()
  143 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  144 |          await this.closebtn.click()
  145 |     await this.instabtn.click()
  146 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  147 |          await this.closebtn.click()
  148 |     await this.linkedinbtn.click()
  149 |     await expect(this.page).toHaveURL('https://lxv.co.in/camerin-site/index.php#')
  150 |          await this.closebtn.click()
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinwebsite.spec.js >> Book free counciling with valid data
- Location: tests\camerinwebsite.spec.js:5:1

# Error details

```
Error: locator.click: Error: strict mode violation: locator('//a[@href="#enquire"]') resolved to 13 elements:
    1) <a href="#enquire" class="btn btn-primary">Book free counselling</a> aka getByRole('link', { name: 'Book free counselling' })
    2) <a class="cs-btn" href="#enquire" data-course="Python Full Stack Development">…</a> aka getByRole('link', { name: 'Enquire now' }).first()
    3) <a class="cs-btn" href="#enquire" data-course="Test3">…</a> aka getByRole('link', { name: 'Enquire now' }).nth(1)
    4) <a class="cs-btn" href="#enquire" data-course="Python Full Stack Development">…</a> aka getByText('Enquire now').nth(2)
    5) <a class="cs-btn" href="#enquire" data-course="Test3">…</a> aka getByText('Enquire now').nth(3)
    6) <a class="cs-btn" href="#enquire" data-course="Python Full Stack Development">…</a> aka getByText('Enquire now').nth(4)
    7) <a class="cs-btn" href="#enquire" data-course="Test3">…</a> aka getByText('Enquire now').nth(5)
    8) <a class="cs-btn" href="#enquire" data-course="test2">…</a> aka getByRole('link', { name: 'Enquire now' }).nth(2)
    9) <a class="cs-btn" href="#enquire" data-course="test2">…</a> aka locator('div:nth-child(3) > .cs-slider > .cs-track > article:nth-child(2) > .cs-btn')
    10) <a class="cs-btn" href="#enquire" data-course="test2">…</a> aka locator('div:nth-child(3) > .cs-slider > .cs-track > article:nth-child(3) > .cs-btn')
    ...

Call log:
  - waiting for locator('//a[@href="#enquire"]')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "Camerin." [ref=e4] [cursor=pointer]:
        - /url: "#top"
      - navigation "Main navigation" [ref=e5]:
        - link "Home" [ref=e6] [cursor=pointer]:
          - /url: "#top"
        - link "About" [ref=e7] [cursor=pointer]:
          - /url: "#about"
        - link "Internship" [ref=e8] [cursor=pointer]:
          - /url: "#internship"
        - link "Contact" [ref=e9] [cursor=pointer]:
          - /url: "#contact"
  - main [ref=e10]:
    - generic [ref=e12]:
      - generic [ref=e13]:
        - heading "Kerala's No. 1 MNC specialist. Best software training institute. Upskill courses. 100% placement guarantee courses." [level=1] [ref=e15]:
          - generic [ref=e16]:
            - text: Kerala's No. 1
            - emphasis [ref=e17]: MNC specialist
          - generic [ref=e18]:
            - text: Best software training
            - emphasis [ref=e19]: institute
          - generic [ref=e20]:
            - text: Upskill
            - emphasis [ref=e21]: courses
          - generic [ref=e22]:
            - text: 100% placement guarantee
            - emphasis [ref=e23]: courses
        - paragraph [ref=e24]:
          - text: Become a
          - generic [ref=e25]:
            - generic [ref=e26]: Python Developer
            - generic [ref=e27]: Data Analyst
            - generic [ref=e28]: AI Engineer
            - generic [ref=e29]: Software Tester
            - generic [ref=e30]: Digital Marketer
            - generic [ref=e31]: HR Professional
        - paragraph [ref=e32]: 11,000+ placements, 100% assurance, 10+ years of industry experience, MNC-focused training and 24×7 life support.
        - generic [ref=e33]:
          - link "Book free counselling" [ref=e34] [cursor=pointer]:
            - /url: "#enquire"
          - link "Explore courses" [ref=e35] [cursor=pointer]:
            - /url: "#courses"
      - img "Camerin students group photo" [ref=e37]
    - paragraph [ref=e40]:
      - generic [ref=e41]: 11,000+ placements
      - text: "|"
      - generic [ref=e42]: 100% assurance
      - text: "|"
      - generic [ref=e43]: 10+ years of industry experience
      - text: "|"
      - generic [ref=e44]: MNC-focused training and 24×7 life support.
    - generic [ref=e46]:
      - generic [ref=e47]:
        - generic [ref=e48]: 11,000+
        - text: Students trained
      - generic [ref=e49]:
        - generic [ref=e50]: 100+
        - text: Hiring companies
      - generic [ref=e51]:
        - generic [ref=e52]: 10+
        - text: Years of experience
      - generic [ref=e53]:
        - generic [ref=e54]: 100%
        - text: Placement assurance
    - generic [ref=e55]:
      - generic [ref=e56]:
        - heading "Our recent placements" [level=2] [ref=e57]
        - paragraph [ref=e58]: Real students, real offers from real companies.
      - generic [ref=e60]:
        - article [ref=e61]:
          - img "Test2" [ref=e62]
          - generic [ref=e63]:
            - heading "Test2" [level=3] [ref=e64]
            - paragraph [ref=e65]: Data Anlyst
            - generic [ref=e66]: Test2
        - article [ref=e67]:
          - img "test1" [ref=e68]
          - generic [ref=e69]:
            - heading "test1" [level=3] [ref=e70]
            - paragraph [ref=e71]: Python Developer
            - generic [ref=e72]: test2
        - article [ref=e73]:
          - img "Test2" [ref=e74]
          - generic [ref=e75]:
            - heading "Test2" [level=3] [ref=e76]
            - paragraph [ref=e77]: Data Anlyst
            - generic [ref=e78]: Test2
        - article [ref=e79]:
          - img "test1" [ref=e80]
          - generic [ref=e81]:
            - heading "test1" [level=3] [ref=e82]
            - paragraph [ref=e83]: Python Developer
            - generic [ref=e84]: test2
        - article [ref=e85]:
          - img "Test2" [ref=e86]
          - generic [ref=e87]:
            - heading "Test2" [level=3] [ref=e88]
            - paragraph [ref=e89]: Data Anlyst
            - generic [ref=e90]: Test2
        - article [ref=e91]:
          - img "test1" [ref=e92]
          - generic [ref=e93]:
            - heading "test1" [level=3] [ref=e94]
            - paragraph [ref=e95]: Python Developer
            - generic [ref=e96]: test2
        - article [ref=e97]:
          - img "Test2" [ref=e98]
          - generic [ref=e99]:
            - heading "Test2" [level=3] [ref=e100]
            - paragraph [ref=e101]: Data Anlyst
            - generic [ref=e102]: Test2
        - article [ref=e103]:
          - img "test1" [ref=e104]
          - generic [ref=e105]:
            - heading "test1" [level=3] [ref=e106]
            - paragraph [ref=e107]: Python Developer
            - generic [ref=e108]: test2
        - article [ref=e109]:
          - img "Test2" [ref=e110]
          - generic [ref=e111]:
            - heading "Test2" [level=3] [ref=e112]
            - paragraph [ref=e113]: Data Anlyst
            - generic [ref=e114]: Test2
        - article [ref=e115]:
          - img "test1" [ref=e116]
          - generic [ref=e117]:
            - heading "test1" [level=3] [ref=e118]
            - paragraph [ref=e119]: Python Developer
            - generic [ref=e120]: test2
        - article [ref=e121]:
          - img "Test2" [ref=e122]
          - generic [ref=e123]:
            - heading "Test2" [level=3] [ref=e124]
            - paragraph [ref=e125]: Data Anlyst
            - generic [ref=e126]: Test2
        - article [ref=e127]:
          - img "test1" [ref=e128]
          - generic [ref=e129]:
            - heading "test1" [level=3] [ref=e130]
            - paragraph [ref=e131]: Python Developer
            - generic [ref=e132]: test2
        - article [ref=e133]:
          - img "Test2" [ref=e134]
          - generic [ref=e135]:
            - heading "Test2" [level=3] [ref=e136]
            - paragraph [ref=e137]: Data Anlyst
            - generic [ref=e138]: Test2
        - article [ref=e139]:
          - img "test1" [ref=e140]
          - generic [ref=e141]:
            - heading "test1" [level=3] [ref=e142]
            - paragraph [ref=e143]: Python Developer
            - generic [ref=e144]: test2
        - article [ref=e145]:
          - img "Test2" [ref=e146]
          - generic [ref=e147]:
            - heading "Test2" [level=3] [ref=e148]
            - paragraph [ref=e149]: Data Anlyst
            - generic [ref=e150]: Test2
        - article [ref=e151]:
          - img "test1" [ref=e152]
          - generic [ref=e153]:
            - heading "test1" [level=3] [ref=e154]
            - paragraph [ref=e155]: Python Developer
            - generic [ref=e156]: test2
    - generic [ref=e157]:
      - generic [ref=e158]:
        - heading "Our hiring partners" [level=2] [ref=e159]
        - paragraph [ref=e160]: Companies that hire Camerin students.
      - generic [ref=e162]:
        - img "Stratovaconsulting" [ref=e164]
        - img "demosite" [ref=e166]
        - img "demosite2" [ref=e168]
    - generic [ref=e171]:
      - generic [ref=e172]:
        - heading "Welcome to Camerin Group" [level=2] [ref=e173]
        - paragraph [ref=e174]: "Two companies, one goal: connecting skilled people with real technology careers."
      - generic [ref=e176]:
        - article [ref=e177]:
          - generic [ref=e178]:
            - heading "Camerin Edutech" [level=3] [ref=e179]
            - paragraph [ref=e180]: Kerala's No. 1 MNC-specialist IT training institution, offering industry-oriented, AI-integrated courses, expert mentorship, practical training, live projects, internships and placement assistance. With 10+ years of experience, 11,000+ students trained and 100+ hiring companies, Camerin turns learning into successful professional journeys.
        - article [ref=e181]:
          - generic [ref=e182]:
            - heading "Camerin Innovate" [level=3] [ref=e183]
            - paragraph [ref=e184]: A leading IT solutions and software development company based in Infopark, Kochi. Specialising in Healthcare IT, Hospital Information Systems (HIS), Clinical Management Systems, HRM, CRM, KOT, Kiosk solutions, web and mobile app development, digital marketing and brand development, delivering customised technology solutions for digital transformation, efficiency and innovation.
    - generic [ref=e186]:
      - generic [ref=e187]:
        - heading "Explore our courses" [level=2] [ref=e188]
        - paragraph [ref=e189]: Upgrade your skills. Build your future. From software development and AI to data science, digital marketing, software testing and healthcare management, pick the programme that matches your goal.
      - generic [ref=e190]:
        - heading "IT & AI" [level=3] [ref=e191]
        - generic [ref=e193]:
          - article [ref=e194]:
            - generic [ref=e195]: "01"
            - heading "Python Full Stack Development" [level=4] [ref=e196]
            - paragraph [ref=e197]: 6 month
            - paragraph [ref=e198]: jglsdjfasdnfnsldnflsdf
            - link "Enquire now" [ref=e199] [cursor=pointer]:
              - /url: "#enquire"
          - article [ref=e202]:
            - generic [ref=e203]: "02"
            - heading "Test3" [level=4] [ref=e204]
            - paragraph [ref=e205]: 6month
            - paragraph [ref=e206]: dasfasasdfasdff asfasfasdf
            - link "Enquire now" [ref=e207] [cursor=pointer]:
              - /url: "#enquire"
          - article [aria-hidden] [ref=e210]:
            - generic [ref=e211]: "01"
            - heading [level=4] [ref=e212]: Python Full Stack Development
            - paragraph [ref=e213]: 6 month
            - paragraph [ref=e214]: jglsdjfasdnfnsldnflsdf
            - link [ref=e215] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
          - article [aria-hidden] [ref=e218]:
            - generic [ref=e219]: "02"
            - heading [level=4] [ref=e220]: Test3
            - paragraph [ref=e221]: 6month
            - paragraph [ref=e222]: dasfasasdfasdff asfasfasdf
            - link [ref=e223] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
          - article [aria-hidden] [ref=e226]:
            - generic [ref=e227]: "01"
            - heading [level=4] [ref=e228]: Python Full Stack Development
            - paragraph [ref=e229]: 6 month
            - paragraph [ref=e230]: jglsdjfasdnfnsldnflsdf
            - link [ref=e231] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
          - article [aria-hidden] [ref=e234]:
            - generic [ref=e235]: "02"
            - heading [level=4] [ref=e236]: Test3
            - paragraph [ref=e237]: 6month
            - paragraph [ref=e238]: dasfasasdfasdff asfasfasdf
            - link [ref=e239] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
      - generic [ref=e242]:
        - heading "Hospital Administer" [level=3] [ref=e243]
        - generic [ref=e245]:
          - article [ref=e246]:
            - generic [ref=e247]: "01"
            - heading "test2" [level=4] [ref=e248]
            - paragraph [ref=e249]: 4 month
            - paragraph [ref=e250]: ggggjgvfulhljhjihk
            - link "Enquire now" [ref=e251] [cursor=pointer]:
              - /url: "#enquire"
          - article [aria-hidden] [ref=e254]:
            - generic [ref=e255]: "01"
            - heading [level=4] [ref=e256]: test2
            - paragraph [ref=e257]: 4 month
            - paragraph [ref=e258]: ggggjgvfulhljhjihk
            - link [ref=e259] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
          - article [aria-hidden] [ref=e262]:
            - generic [ref=e263]: "01"
            - heading [level=4] [ref=e264]: test2
            - paragraph [ref=e265]: 4 month
            - paragraph [ref=e266]: ggggjgvfulhljhjihk
            - link [ref=e267] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
          - article [aria-hidden] [ref=e270]:
            - generic [ref=e271]: "01"
            - heading [level=4] [ref=e272]: test2
            - paragraph [ref=e273]: 4 month
            - paragraph [ref=e274]: ggggjgvfulhljhjihk
            - link [ref=e275] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
          - article [aria-hidden] [ref=e278]:
            - generic [ref=e279]: "01"
            - heading [level=4] [ref=e280]: test2
            - paragraph [ref=e281]: 4 month
            - paragraph [ref=e282]: ggggjgvfulhljhjihk
            - link [ref=e283] [cursor=pointer]:
              - /url: "#enquire"
              - text: Enquire now
    - generic [ref=e287]:
      - generic [ref=e288]:
        - heading "Why Camerin?" [level=2] [ref=e289]
        - paragraph [ref=e290]: Eight career-development and placement-support features built into every course.
      - generic [ref=e291]:
        - article [ref=e292]:
          - heading "Aptitude training" [level=3] [ref=e293]
          - paragraph [ref=e294]: Dedicated aptitude sessions every Saturday cover logical reasoning, quantitative aptitude and problem-solving, the same skills companies test in recruitment.
        - article [ref=e295]:
          - heading "Communication & soft skills" [level=3] [ref=e296]
          - paragraph [ref=e297]: Training in verbal communication, presentation and interpersonal skills. Online students get their own dedicated online sessions.
        - article [ref=e298]:
          - heading "MNC coding & technical preparation" [level=3] [ref=e299]
          - paragraph [ref=e300]: Coding practice, programming challenges and company-oriented assessment preparation based on what MNCs actually ask.
        - article [ref=e301]:
          - heading "Initial mock interview & MNC eligibility check" [level=3] [ref=e302]
          - paragraph [ref=e303]: Our technical and placement teams assess your skills and interview readiness. Eligible students are shortlisted for the dedicated MNC placement track.
        - article [ref=e304]:
          - heading "Company applications & placement opportunities" [level=3] [ref=e305]
          - paragraph [ref=e306]: The placement team finds relevant openings and supports eligible students in applying, matched to qualifications, skills and career interests.
        - article [ref=e307]:
          - heading "Technical assessments & practical interview prep" [level=3] [ref=e308]
          - paragraph [ref=e309]: Machine tests, coding assessments, hackathon preparation, technical mock interviews and problem-solving exercises.
        - article [ref=e310]:
          - heading "Company-specific interview preparation" [level=3] [ref=e311]
          - paragraph [ref=e312]: Before each interview, focused preparation using previous questions, assessment patterns and interview experiences, then mock rounds.
        - article [ref=e313]:
          - heading "Location-based placement assistance" [level=3] [ref=e314]
          - paragraph [ref=e315]: Guidance towards opportunities in Kerala, other Indian states and abroad, based on your location preference and company requirements.
    - generic [ref=e317]:
      - generic [ref=e318]:
        - heading "Internship opportunities" [level=2] [ref=e319]
        - paragraph [ref=e320]: Build practical experience through industry-oriented learning, live projects and internship opportunities as part of your career journey.
        - list [ref=e321]:
          - listitem [ref=e322]: Live projects
          - listitem [ref=e323]: Expert mentorship
          - listitem [ref=e324]: Industry-oriented training
          - listitem [ref=e325]: Placement assistance
      - link "Enquire about internships" [ref=e326] [cursor=pointer]:
        - /url: "#contact"
    - generic [ref=e328]:
      - heading "Your journey to an MNC" [level=2] [ref=e330]
      - list [ref=e331]:
        - listitem [ref=e332]:
          - generic [ref=e333]: "1"
          - heading "Join your course" [level=3] [ref=e334]
          - paragraph [ref=e335]: Start industry-oriented, AI-integrated training with expert mentors.
        - listitem [ref=e336]:
          - generic [ref=e337]: "2"
          - heading "Build aptitude & communication" [level=3] [ref=e338]
          - paragraph [ref=e339]: Weekly aptitude sessions and soft-skills training.
        - listitem [ref=e340]:
          - generic [ref=e341]: "3"
          - heading "Prepare for MNC coding rounds" [level=3] [ref=e342]
          - paragraph [ref=e343]: Coding practice, programming challenges and assessments.
        - listitem [ref=e344]:
          - generic [ref=e345]: "4"
          - heading "Clear the mock interview" [level=3] [ref=e346]
          - paragraph [ref=e347]: Initial assessment decides your MNC eligibility.
        - listitem [ref=e348]:
          - generic [ref=e349]: "5"
          - heading "Apply to companies" [level=3] [ref=e350]
          - paragraph [ref=e351]: The placement team coordinates your applications.
        - listitem [ref=e352]:
          - generic [ref=e353]: "6"
          - heading "Prepare for each company" [level=3] [ref=e354]
          - paragraph [ref=e355]: Company-specific questions and mock interviews.
        - listitem [ref=e356]:
          - generic [ref=e357]: "7"
          - heading "Get placed" [level=3] [ref=e358]
          - paragraph [ref=e359]: Attend interviews and join your MNC.
    - generic [ref=e361]:
      - generic [ref=e362]:
        - heading "Blogs & career insights" [level=2] [ref=e363]
        - paragraph [ref=e364]: Latest articles and career guidance.
      - generic [ref=e365]:
        - link "Career guidance How to prepare for your first MNC interview Read article" [ref=e366] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e367]: Career guidance
          - heading "How to prepare for your first MNC interview" [level=3] [ref=e368]
          - generic [ref=e369]: Read article
        - link "Placement tips Aptitude test basics every fresher should practise Read article" [ref=e370] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e371]: Placement tips
          - heading "Aptitude test basics every fresher should practise" [level=3] [ref=e372]
          - generic [ref=e373]: Read article
        - link "Technology Why GenAI skills are now part of every developer role Read article" [ref=e374] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e375]: Technology
          - heading "Why GenAI skills are now part of every developer role" [level=3] [ref=e376]
          - generic [ref=e377]: Read article
    - generic [ref=e379]:
      - generic [ref=e380]:
        - heading "Ready to get MNC-ready?" [level=2] [ref=e381]
        - paragraph [ref=e382]: Tell us which course interests you and our counsellor will call you back.
      - generic [ref=e383]:
        - textbox [aria-hidden] [ref=e384]
        - generic [ref=e385]:
          - text: Name
          - textbox "Name" [ref=e386]
        - generic [ref=e387]:
          - text: Course
          - combobox "Course" [ref=e388]:
            - option "Select a course" [selected]
            - option "Python Full Stack Development"
            - option "Test3"
            - option "test2"
        - generic [ref=e389]:
          - text: Phone number
          - textbox "Phone number" [ref=e390]
        - button "Request a call back" [ref=e391] [cursor=pointer]
        - status [ref=e392]
  - contentinfo [ref=e393]:
    - generic [ref=e394]:
      - generic [ref=e395]:
        - generic [ref=e396]:
          - heading "Make smarter decisions for your future." [level=3] [ref=e397]
          - paragraph [ref=e398]: Talk to a Camerin counsellor about courses, fees and placement support.
        - link "Send enquiry" [ref=e399] [cursor=pointer]:
          - /url: "#enquire"
      - generic [ref=e400]:
        - generic [ref=e401]:
          - link "Camerin." [ref=e402] [cursor=pointer]:
            - /url: "#top"
          - paragraph [ref=e403]: Kerala's No. 1 MNC-specialist IT training institution, with 11,000+ students trained and 100+ hiring companies.
          - list [ref=e404]:
            - listitem [ref=e405]:
              - link "Facebook" [ref=e406] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e409]:
              - link "Instagram" [ref=e410] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e415]:
              - link "LinkedIn" [ref=e416] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e419]:
              - link "YouTube" [ref=e420] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e424]:
              - link "WhatsApp" [ref=e425] [cursor=pointer]:
                - /url: "#"
        - navigation "Quick links" [ref=e429]:
          - heading "Quick links" [level=4] [ref=e430]
          - link "About us" [ref=e431] [cursor=pointer]:
            - /url: "#about"
          - link "Courses" [ref=e432] [cursor=pointer]:
            - /url: "#courses"
          - link "Placements" [ref=e433] [cursor=pointer]:
            - /url: "#placements"
          - link "Why Camerin" [ref=e434] [cursor=pointer]:
            - /url: "#why"
          - link "Success stories" [ref=e435] [cursor=pointer]:
            - /url: "#stories"
          - link "Blogs" [ref=e436] [cursor=pointer]:
            - /url: "#blogs"
        - navigation "Popular courses" [ref=e437]:
          - heading "Popular courses" [level=4] [ref=e438]
          - link "Python Full Stack" [ref=e439] [cursor=pointer]:
            - /url: "#courses"
          - link "Data Science & ML" [ref=e440] [cursor=pointer]:
            - /url: "#courses"
          - link "Data Analytics with AI" [ref=e441] [cursor=pointer]:
            - /url: "#courses"
          - link "Generative & Agentic AI" [ref=e442] [cursor=pointer]:
            - /url: "#courses"
          - link "Software Testing" [ref=e443] [cursor=pointer]:
            - /url: "#courses"
          - link "Hospital Administration" [ref=e444] [cursor=pointer]:
            - /url: "#courses"
        - generic [ref=e445]:
          - heading "Contact us" [level=4] [ref=e446]
          - paragraph [ref=e447]:
            - generic [ref=e451]: Infopark, Kochi, Kerala
          - paragraph [ref=e452]:
            - link "+91 00000 00000" [ref=e455] [cursor=pointer]:
              - /url: tel:+910000000000
          - paragraph [ref=e456]:
            - link "info@example.com" [ref=e460] [cursor=pointer]:
              - /url: mailto:info@example.com
      - generic [ref=e461]:
        - generic [ref=e462]: © 2026 Camerin Group. All rights reserved.
        - generic [ref=e463]:
          - link "Privacy policy" [ref=e464] [cursor=pointer]:
            - /url: "#"
          - link "Terms & conditions" [ref=e465] [cursor=pointer]:
            - /url: "#"
    - link "Back to top" [ref=e466] [cursor=pointer]:
      - /url: "#top"
  - dialog "Get a free career counselling call" [ref=e470]:
    - button "Close" [active] [ref=e471] [cursor=pointer]: ×
    - heading "Get a free career counselling call" [level=3] [ref=e472]
    - generic [ref=e473]:
      - textbox [aria-hidden] [ref=e474]
      - generic [ref=e475]:
        - text: Name
        - textbox "Name" [ref=e476]
      - generic [ref=e477]:
        - text: Course
        - combobox "Course" [ref=e478]:
          - option "Select a course" [selected]
          - option "Python Full Stack Development"
          - option "Test3"
          - option "test2"
      - generic [ref=e479]:
        - text: Phone number
        - textbox "Phone number" [ref=e480]
      - button "Request a call back" [ref=e481] [cursor=pointer]
      - status [ref=e482]
```

# Test source

```ts
  1  | import {test,expect } from '@playwright/test'
  2  | export class Camerinwebpage{constructor(page){
  3  |     this.page=page
  4  |     this.bookfreecouncilbtn=page.locator('//a[@href="#enquire"]')
  5  |     this.nameincouncilfld=page.locator('//section[@id="enquire"]//form[@data-enquiry]//input[@name="name"]')
  6  |     this.coursecouncilfld=page.locator('//section[@id="enquire"]//form[@data-enquiry]//select[@name="course"]')
  7  |     this.phonecouncil=page.locator('//section[@id="enquire"]//form[@data-enquiry]//input[@name="phone"]')
  8  |     this.reqacallback=page.locator('//section[@id="enquire"]//form[@data-enquiry]//button[@type="submit"]')
  9  | }
  10 | 
  11 | 
  12 | async navigatetoapp(){
  13 |  await this.page.goto('https://lxv.co.in/camerin-site/index.php#top')
  14 | }
  15 | 
  16 | async bookfreecouncil(){
> 17 |     await this.bookfreecouncilbtn.click()
     |                                   ^ Error: locator.click: Error: strict mode violation: locator('//a[@href="#enquire"]') resolved to 13 elements:
  18 |     await this.nameincouncilfld.fill('Nabhan')
  19 |     await this.coursecouncilfld.selectOption({ index: 2 })
  20 |     await this.phonecouncil.fill('9562492046')
  21 |     await this.reqacallback.click()
  22 |     await expect(this.page).toHaveText('Thank you. We will call you back shortly.')
  23 | 
  24 | }
  25 | 
  26 | 
  27 | 
  28 | 
  29 |  
  30 | }
```
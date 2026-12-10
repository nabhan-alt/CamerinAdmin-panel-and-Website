# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinwebsite.spec.js >> all links on the page are working
- Location: tests\camerinwebsite.spec.js:36:1

# Error details

```
ReferenceError: button is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
    - generic [ref=e360]:
      - generic [ref=e361]:
        - heading "Student success stories" [level=2] [ref=e362]
        - paragraph [ref=e363]: Hear it from the students who made it.
      - generic [ref=e365]:
        - article [ref=e366] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e368]
          - generic [ref=e371]:
            - strong [ref=e372]: Nabhan
            - generic [ref=e373]: Software Tester
        - article [ref=e374] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e376]
          - generic [ref=e379]:
            - strong [ref=e380]: Nabhan
            - generic [ref=e381]: Software Tester
        - article [ref=e382] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e384]
          - generic [ref=e387]:
            - strong [ref=e388]: Nabhan
            - generic [ref=e389]: Software Tester
        - article [ref=e390] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e392]
          - generic [ref=e395]:
            - strong [ref=e396]: Nabhan
            - generic [ref=e397]: Software Tester
        - article [ref=e398] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e400]
          - generic [ref=e403]:
            - strong [ref=e404]: Nabhan
            - generic [ref=e405]: Software Tester
        - article [ref=e406] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e408]
          - generic [ref=e411]:
            - strong [ref=e412]: Nabhan
            - generic [ref=e413]: Software Tester
        - article [ref=e414] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e416]
          - generic [ref=e419]:
            - strong [ref=e420]: Nabhan
            - generic [ref=e421]: Software Tester
        - article [ref=e422] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e424]
          - generic [ref=e427]:
            - strong [ref=e428]: Nabhan
            - generic [ref=e429]: Software Tester
        - article [ref=e430] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e432]
          - generic [ref=e435]:
            - strong [ref=e436]: Nabhan
            - generic [ref=e437]: Software Tester
        - article [ref=e438] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e440]
          - generic [ref=e443]:
            - strong [ref=e444]: Nabhan
            - generic [ref=e445]: Software Tester
        - article [ref=e446] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e448]
          - generic [ref=e451]:
            - strong [ref=e452]: Nabhan
            - generic [ref=e453]: Software Tester
        - article [ref=e454] [cursor=pointer]:
          - button "Play video from Nabhan" [ref=e456]
          - generic [ref=e459]:
            - strong [ref=e460]: Nabhan
            - generic [ref=e461]: Software Tester
    - generic [ref=e463]:
      - generic [ref=e464]:
        - heading "Blogs & career insights" [level=2] [ref=e465]
        - paragraph [ref=e466]: Latest articles and career guidance.
      - generic [ref=e467]:
        - link "Career guidance How to prepare for your first MNC interview Read article" [ref=e468] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e469]: Career guidance
          - heading "How to prepare for your first MNC interview" [level=3] [ref=e470]
          - generic [ref=e471]: Read article
        - link "Placement tips Aptitude test basics every fresher should practise Read article" [ref=e472] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e473]: Placement tips
          - heading "Aptitude test basics every fresher should practise" [level=3] [ref=e474]
          - generic [ref=e475]: Read article
        - link "Technology Why GenAI skills are now part of every developer role Read article" [ref=e476] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e477]: Technology
          - heading "Why GenAI skills are now part of every developer role" [level=3] [ref=e478]
          - generic [ref=e479]: Read article
    - generic [ref=e481]:
      - generic [ref=e482]:
        - heading "Ready to get MNC-ready?" [level=2] [ref=e483]
        - paragraph [ref=e484]: Tell us which course interests you and our counsellor will call you back.
      - generic [ref=e485]:
        - textbox [aria-hidden] [ref=e486]
        - generic [ref=e487]:
          - text: Name
          - textbox "Name" [ref=e488]
        - generic [ref=e489]:
          - text: Course
          - combobox "Course" [ref=e490]:
            - option "Select a course" [selected]
            - option "Python Full Stack Development"
            - option "Test3"
            - option "test2"
        - generic [ref=e491]:
          - text: Phone number
          - textbox "Phone number" [ref=e492]
        - button "Request a call back" [ref=e493] [cursor=pointer]
        - status [ref=e494]
  - contentinfo [ref=e495]:
    - generic [ref=e496]:
      - generic [ref=e497]:
        - generic [ref=e498]:
          - heading "Make smarter decisions for your future." [level=3] [ref=e499]
          - paragraph [ref=e500]: Talk to a Camerin counsellor about courses, fees and placement support.
        - link "Send enquiry" [ref=e501] [cursor=pointer]:
          - /url: "#enquire"
      - generic [ref=e502]:
        - generic [ref=e503]:
          - link "Camerin." [ref=e504] [cursor=pointer]:
            - /url: "#top"
          - paragraph [ref=e505]: Kerala's No. 1 MNC-specialist IT training institution, with 11,000+ students trained and 100+ hiring companies.
          - list [ref=e506]:
            - listitem [ref=e507]:
              - link "Facebook" [ref=e508] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e511]:
              - link "Instagram" [ref=e512] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e517]:
              - link "LinkedIn" [ref=e518] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e521]:
              - link "YouTube" [ref=e522] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e526]:
              - link "WhatsApp" [ref=e527] [cursor=pointer]:
                - /url: "#"
        - navigation "Quick links" [ref=e531]:
          - heading "Quick links" [level=4] [ref=e532]
          - link "About us" [ref=e533] [cursor=pointer]:
            - /url: "#about"
          - link "Courses" [ref=e534] [cursor=pointer]:
            - /url: "#courses"
          - link "Placements" [ref=e535] [cursor=pointer]:
            - /url: "#placements"
          - link "Why Camerin" [ref=e536] [cursor=pointer]:
            - /url: "#why"
          - link "Success stories" [ref=e537] [cursor=pointer]:
            - /url: "#stories"
          - link "Blogs" [ref=e538] [cursor=pointer]:
            - /url: "#blogs"
        - navigation "Popular courses" [ref=e539]:
          - heading "Popular courses" [level=4] [ref=e540]
          - link "Python Full Stack" [ref=e541] [cursor=pointer]:
            - /url: "#courses"
          - link "Data Science & ML" [ref=e542] [cursor=pointer]:
            - /url: "#courses"
          - link "Data Analytics with AI" [ref=e543] [cursor=pointer]:
            - /url: "#courses"
          - link "Generative & Agentic AI" [ref=e544] [cursor=pointer]:
            - /url: "#courses"
          - link "Software Testing" [ref=e545] [cursor=pointer]:
            - /url: "#courses"
          - link "Hospital Administration" [ref=e546] [cursor=pointer]:
            - /url: "#courses"
        - generic [ref=e547]:
          - heading "Contact us" [level=4] [ref=e548]
          - paragraph [ref=e549]:
            - generic [ref=e553]: Infopark, Kochi, Kerala
          - paragraph [ref=e554]:
            - link "+91 00000 00000" [ref=e557] [cursor=pointer]:
              - /url: tel:+910000000000
          - paragraph [ref=e558]:
            - link "info@example.com" [ref=e562] [cursor=pointer]:
              - /url: mailto:info@example.com
      - generic [ref=e563]:
        - generic [ref=e564]: © 2026 Camerin Group. All rights reserved.
        - generic [ref=e565]:
          - link "Privacy policy" [ref=e566] [cursor=pointer]:
            - /url: "#"
          - link "Terms & conditions" [ref=e567] [cursor=pointer]:
            - /url: "#"
    - link "Back to top" [ref=e568] [cursor=pointer]:
      - /url: "#top"
```

# Test source

```ts
  1  | import { test,expect} from '@playwright/test'
  2  | import datas from '../util/data.json' with {type:'json'}
  3  | import { Camerinwebpage } from '../pages/camerinwebsite'
  4  | 
  5  | test('Book free counciling with valid data',async({page})=>{
  6  |     const camweb=new Camerinwebpage(page)
  7  |     await camweb.navigatetoapp()
  8  |     await camweb.bookfreecouncil()
  9  | })
  10 | 
  11 | test('explore button',async({page})=>{
  12 |     const camweb=new Camerinwebpage(page)
  13 |     await camweb.navigatetoapp()
  14 | await camweb.explorecourse()
  15 | await camweb.sendenqrybtnclick()
  16 | })
  17 | 
  18 | test('buttons and links',async({page})=>{
  19 |      const camweb=new Camerinwebpage(page)
  20 |     await camweb.navigatetoapp()
  21 |     await camweb.homebtnfunction()
  22 | })
  23 | 
  24 | test('Popular courses function',async({page})=>{
  25 |     const camweb=new Camerinwebpage(page)
  26 |     await camweb.navigatetoapp()
  27 |     await camweb.popularcourseslinks()
  28 | })
  29 | 
  30 | test('quick links section',async({page})=>{
  31 | const camweb=new Camerinwebpage(page)
  32 |     await camweb.navigatetoapp()
  33 |     await camweb.quicklinksfunction()
  34 | })
  35 | 
  36 | test('all links on the page are working', async ({ page, request }) => {
  37 |     const camweb=new Camerinwebpage(page)
  38 |     await camweb.navigatetoapp()
> 39 |     await camweb.verifySocialLink(button, expectedHost)
     |                                   ^ ReferenceError: button is not defined
  40 |     await camweb.enquireabtinternshipfunction()
  41 |    
  42 | })
  43 | 
  44 | 
  45 | 
  46 | 
  47 |  
  48 | 
  49 | 
  50 | 
  51 | 
```
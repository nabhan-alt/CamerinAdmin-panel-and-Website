# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanel.spec.js >> adminpanel login with validpassword
- Location: tests\camerinAdminpanel.spec.js:5:1

# Error details

```
Error: locator.click: TypeError: text.replace is not a function
    at quoteCSSAttributeValue (<anonymous>:458:19)
    at makeSelectorForId (<anonymous>:6346:68)
    at cssFallback (<anonymous>:6373:21)
    at generateSelectorFor (<anonymous>:6211:121)
    at generateSelector (<anonymous>:6143:22)
    at InjectedScript.generateSelectorSimple (<anonymous>:7166:12)
    at <anonymous>:8082:24
    at Array.map (<anonymous>)
    at InjectedScript._generateSelectors (<anonymous>:8080:52)
    at InjectedScript.strictModeViolationError (<anonymous>:8092:24)
Call log:
  - waiting for locator('//button[@class="btn danger"]')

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
    - heading "Courses (8)" [level=2] [ref=f3e31]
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
          - strong [ref=f3e51]: Software Testing
          - text: 3 monthsIT & AI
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
```
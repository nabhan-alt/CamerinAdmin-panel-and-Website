# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanel.spec.js >> adminpanel login with validpassword
- Location: tests\camerinAdminpanel.spec.js:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - banner [ref=f2e2]:
    - strong [ref=f2e3]: Camerin admin
    - navigation [ref=f2e4]:
      - link "Courses" [ref=f2e5] [cursor=pointer]:
        - /url: "?tab=courses"
      - link "Placements" [ref=f2e6] [cursor=pointer]:
        - /url: "?tab=placements"
      - link "Testimonials" [ref=f2e7] [cursor=pointer]:
        - /url: "?tab=testimonials"
      - link "Hiring partners" [ref=f2e8] [cursor=pointer]:
        - /url: "?tab=partners"
      - link "Hero photo" [ref=f2e9] [cursor=pointer]:
        - /url: "?tab=hero"
      - link "Enquiries (0)" [ref=f2e10] [cursor=pointer]:
        - /url: "?tab=leads"
    - generic [ref=f2e11]:
      - link "View site" [ref=f2e12] [cursor=pointer]:
        - /url: index.php
      - text: ·
      - link "Log out" [ref=f2e13] [cursor=pointer]:
        - /url: "?logout=1"
  - main [ref=f2e14]:
    - generic [ref=f2e15]:
      - heading "Add course" [level=2] [ref=f2e16]
      - generic [ref=f2e17]:
        - generic [ref=f2e18]:
          - text: Course title
          - textbox "Course title" [ref=f2e19]:
            - /placeholder: e.g. Python Full Stack Development
            - text: Software Testing
        - generic [ref=f2e20]:
          - text: Duration
          - textbox "Duration" [ref=f2e21]:
            - /placeholder: e.g. 6 months
            - text: 3 months
        - generic [ref=f2e22]:
          - text: Group (courses with the same group slide together)
          - combobox "Group (courses with the same group slide together)" [active] [ref=f2e23]: IT & AI
        - generic [ref=f2e24]:
          - text: Icon (JPG / PNG / WebP, max 5 MB, square works best)
          - button "Icon (JPG / PNG / WebP, max 5 MB, square works best)" [ref=f2e25]
        - generic [ref=f2e26]:
          - text: Description (max 400 characters)
          - textbox "Description (max 400 characters)" [ref=f2e27]
        - button "Upload course" [ref=f2e28] [cursor=pointer]
      - paragraph [ref=f2e29]: Courses show on the homepage in the order added, in one sliding row per group.
    - heading "Courses (11)" [level=2] [ref=f2e30]
    - generic [ref=f2e31]:
      - generic [ref=f2e32]:
        - generic [ref=f2e33]:
          - strong [ref=f2e34]: Python Full Stack Development
          - text: 6 monthIT & AI
        - button "Delete" [ref=f2e35] [cursor=pointer]
      - generic [ref=f2e36]:
        - generic [ref=f2e37]:
          - strong [ref=f2e38]: test2
          - text: 4 monthHospital Administer
        - button "Delete" [ref=f2e39] [cursor=pointer]
      - generic [ref=f2e40]:
        - generic [ref=f2e41]:
          - strong [ref=f2e42]: Test3
          - text: 6monthIT & AI
        - button "Delete" [ref=f2e43] [cursor=pointer]
      - generic [ref=f2e44]:
        - generic [ref=f2e45]:
          - strong [ref=f2e46]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e47] [cursor=pointer]
      - generic [ref=f2e48]:
        - generic [ref=f2e49]:
          - strong [ref=f2e50]: software testing
          - text: 3 monthsIT OFFICES
        - button "Delete" [ref=f2e51] [cursor=pointer]
      - generic [ref=f2e52]:
        - generic [ref=f2e53]:
          - strong [ref=f2e54]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e55] [cursor=pointer]
      - generic [ref=f2e56]:
        - generic [ref=f2e57]:
          - strong [ref=f2e58]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e59] [cursor=pointer]
      - generic [ref=f2e60]:
        - generic [ref=f2e61]:
          - strong [ref=f2e62]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e63] [cursor=pointer]
      - generic [ref=f2e64]:
        - generic [ref=f2e65]:
          - strong [ref=f2e66]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e67] [cursor=pointer]
      - generic [ref=f2e68]:
        - generic [ref=f2e69]:
          - strong [ref=f2e70]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e71] [cursor=pointer]
      - generic [ref=f2e72]:
        - generic [ref=f2e73]:
          - strong [ref=f2e74]: Software Testing
          - text: 3 monthsIT & AI
        - button "Delete" [ref=f2e75] [cursor=pointer]
```
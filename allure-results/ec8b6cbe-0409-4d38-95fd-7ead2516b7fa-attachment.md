# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinAdminpanelpositivetestcases.spec.js >> testimonial>upload testimonial>delete testimonial
- Location: tests\camerinAdminpanelpositivetestcases.spec.js:32:1

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - banner [ref=f4e2]:
    - strong [ref=f4e3]: Camerin admin
    - navigation [ref=f4e4]:
      - link "Courses" [ref=f4e5] [cursor=pointer]:
        - /url: "?tab=courses"
      - link "Placements" [ref=f4e6] [cursor=pointer]:
        - /url: "?tab=placements"
      - link "Testimonials" [ref=f4e7] [cursor=pointer]:
        - /url: "?tab=testimonials"
      - link "Hiring partners" [ref=f4e8] [cursor=pointer]:
        - /url: "?tab=partners"
      - link "Hero photo" [ref=f4e9] [cursor=pointer]:
        - /url: "?tab=hero"
      - link "Enquiries (0)" [ref=f4e10] [cursor=pointer]:
        - /url: "?tab=leads"
    - generic [ref=f4e11]:
      - link "View site" [ref=f4e12] [cursor=pointer]:
        - /url: index.php
      - text: ·
      - link "Log out" [ref=f4e13] [cursor=pointer]:
        - /url: "?logout=1"
  - main [ref=f4e14]:
    - paragraph [ref=f4e15]: Testimonial deleted.
    - generic [ref=f4e16]:
      - heading "Add testimonial video" [level=2] [ref=f4e17]
      - generic [ref=f4e18]:
        - generic [ref=f4e19]:
          - text: Student name
          - textbox "Student name" [ref=f4e20]
        - generic [ref=f4e21]:
          - text: Role / company
          - textbox "Role / company" [ref=f4e22]:
            - /placeholder: e.g. Software Developer, Infosys
        - generic [ref=f4e23]:
          - text: Video file (MP4 / WebM, max 60 MB, vertical reels work best)
          - button "Video file (MP4 / WebM, max 60 MB, vertical reels work best)" [ref=f4e24]
        - generic [ref=f4e25]:
          - text: …or YouTube link
          - textbox "…or YouTube link" [ref=f4e26]:
            - /placeholder: https://youtube.com/shorts/…
        - generic [ref=f4e27]:
          - text: Thumbnail (optional, JPG / PNG / WebP)
          - button "Thumbnail (optional, JPG / PNG / WebP)" [ref=f4e28]
        - button "Upload testimonial" [ref=f4e29] [cursor=pointer]
      - paragraph [ref=f4e30]:
        - text: Use one of video file or YouTube link. Large videos also need
        - code [ref=f4e31]: upload_max_filesize
        - text: and
        - code [ref=f4e32]: post_max_size
        - text: raised in php.ini.
    - heading "Testimonials (0)" [level=2] [ref=f4e33]
```
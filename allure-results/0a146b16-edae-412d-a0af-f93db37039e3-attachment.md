# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: camerinwebsite.spec.js >> explore button
- Location: tests\camerinwebsite.spec.js:11:1

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://lxv.co.in/camerin-site/index.php#top", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | export class Camerinwebpage {
  4  |     constructor(page) {
  5  |         this.page = page
  6  |         this.bookfreecouncilbtn = page.getByRole('link', { name: 'Book free counselling' })
  7  |         this.dialog = page.getByRole('dialog', { name: 'Get a free career counselling' })
  8  |         this.namebox = this.dialog.getByLabel('Name')
  9  |         this.coursebox = this.dialog.getByLabel('Course')
  10 |         this.numberbox= this.dialog.getByLabel('Phone number')
  11 |         this.reqcallbtn = this.dialog.getByRole('button', { name: 'Request a call back' })
  12 |         this.explorecoursebtn=this.dialog.getByLabel('Explore courses')
  13 |     }
  14 | 
  15 |     async navigatetoapp() {
> 16 |         await this.page.goto('https://lxv.co.in/camerin-site/index.php#top')
     |                         ^ Error: page.goto: Target page, context or browser has been closed
  17 |     }
  18 | 
  19 |     async bookfreecouncil() {
  20 |         await this.bookfreecouncilbtn.click()
  21 |         await expect(this.dialog).toBeVisible()
  22 | 
  23 |         await this.namebox.fill('Nabhan')
  24 |         await this.coursebox.selectOption('Python Full Stack Development')
  25 |         await this.numberbox.fill('9562492046')
  26 |         await this.reqcallbtn.click()
  27 | 
  28 |         await expect(this.page.getByText('Thank you. We will call you')).toBeVisible()
  29 |     }
  30 | 
  31 |     async explorecourse(){
  32 |         await this.explorecoursebtn.click()
  33 |     }
  34 | }
```
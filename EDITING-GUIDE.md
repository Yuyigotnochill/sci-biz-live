# SCI-BIZ Website: Editing Guide

This site has no database and no build step. Almost everything you will ever change is a small text file inside `js/data/`.

**After any change:** save the file (Ctrl+S), then refresh the browser with **Ctrl+F5**.

---

## Quick table: "I want to change..."

| I want to change... | Open this file | Edit this part |
|---|---|---|
| Event date and countdown | `js/data/event-config.js` | `startDate`, `endDate`, `dateLabel` |
| Event name, tagline, host school | `js/data/event-config.js` | `name`, `tagline`, `host` |
| Venue name, address, map | `js/data/event-config.js` | `venue` (paste a Google Maps *embed* link in `mapEmbedUrl`) |
| Contact email / phone | `js/data/event-config.js` | `contact` |
| Social media links | `js/data/event-config.js` | `social` (empty links stay hidden) |
| Home page numbers (categories, days, awards, delegates) | `js/data/event-config.js` | `stats` |
| Home "About" text and "How it works" steps | `js/data/event-config.js` | `about`, `howItWorks` |
| Menu and footer links | `js/data/event-config.js` | `nav` (`primary` = main bar, `more` = dropdown) |
| Science category names, descriptions, team size | `js/data/science-categories.js` | the category's `{ ... }` block |
| Business category names, descriptions, team size | `js/data/business-categories.js` | the category's `{ ... }` block |
| Filter buttons on category pages | `js/data/science-categories.js` / `business-categories.js` | `scienceFilters` / `businessFilters` at the top |
| Category study guide PDFs | `js/data/...-categories.js` | add `guideUrl: "assets/guides/file.pdf"` to the category |
| Team members | `js/data/team.js` | `teamMembers` and `teamDepartments` |
| Team photos | `assets/team/` + `js/data/team.js` | put the image in the folder, set `photo: "assets/team/name.jpg"` |
| About page words | `js/data/about.js` | any text |
| Rules | `js/data/rules.js` | `rulesSections` (and `rulesNotice` for the draft banner) |
| Schedule (days, times, venues) | `js/data/schedule.js` | `scheduleDays` (and `scheduleNotice`) |
| Home page FAQ | `js/data/faq.js` | the questions and answers (if you can't find it, look in `js/data/`) |
| Colors and fonts, Science zone | `css/themes/science-theme.css` | the `--color-...` and `--font-...` lines at the top |
| Colors and fonts, Business zone | `css/themes/business-theme.css` | the `--color-...` and `--font-...` lines at the top |
| Colors and fonts, Home | `css/themes/home-theme.css` | the `--color-...` and `--font-...` lines at the top |
| Spacing, rounded corners, animation speed (everywhere) | `css/base/variables.css` | the matching variable |
| Wing colors on About/Team/Rules/Schedule/Contact | `css/pages/inner.css` | `--wing-science`, `--wing-business` at the top |
| Registration form fields (what people fill in) | `register.html` | the `<div class="field">` blocks |
| Registration rules (e.g. phone format) | `js/components/form-validation.js` | `validatePhone`, `validateName`, ... |
| Where registrations and messages are saved | `js/data/event-config.js` | `registerEndpoint` (the Google Apps Script link) |
| Logo and tab icon | `assets/logos/sci-biz-wordmark.svg` | replace the file (keep the same name) |
| Menu look | `css/components/navbar.css` | any style |
| Science background animation | `js/backgrounds/particles-science.js` | dot count, speed |
| Business chart animation | `js/backgrounds/candles-business.js` | `SPEED` at the top |

---

## Step-by-step recipes

### Set the real event date
1. Open `js/data/event-config.js`.
2. Set `startDate` and `endDate` like this: `"2027-03-14T09:00:00+05:00"` (year-month-day, `T`, time, `+05:00` for Pakistan).
3. Set `dateLabel` to the text people should see, e.g. `"14-15 March 2027"`.
4. Open `js/data/schedule.js` and fill in each day's `date`.
5. Save, refresh. The home page switches from "Date to be announced" to a live countdown by itself.

### Add a new category
1. Open `js/data/science-categories.js` or `js/data/business-categories.js`.
2. Copy one whole `{ ... },` block and paste it just below.
3. Change `id` (must be unique, lowercase, with dashes), `name`, `tags`, `teamSize`, `description`, `details`.
4. `icon` must be a name that exists in `js/components/icons.js` (it shows a plus sign if not).
5. Save. The card, the search, the pop-up, the Register dropdown and the Rules study-guide list all update by themselves.

### Remove a category
Delete its whole `{ ... },` block. Make sure the commas still line up.

### Add a team member
1. Open `js/data/team.js`.
2. Copy one line inside `teamMembers`, paste it, and change `name`, `role` and `department`.
3. `department` must match one of the names in `teamDepartments` exactly.
4. Optional: add a photo (see the table above).

### Add or change a schedule event
1. Open `js/data/schedule.js`.
2. Copy one `{ time, title, wing, venue, description }` block inside the right day.
3. `wing` must be `"science"`, `"business"` or `"general"`.
4. Replace `"TBA"` with the real time, e.g. `"9:00 AM"`. When everything is final, set `scheduleNotice` to `""` to hide the draft banner.

### Add or change rules
Open `js/data/rules.js`. Edit the lines inside a section, or copy a whole section block (give it a new unique `id`). Set `rulesNotice` to `""` to hide the draft banner once the rules are final.

### Show the social media icons
Paste the real links into `social` in `js/data/event-config.js`. Empty ones stay hidden everywhere.

### Change the colors
1. Pick the zone's theme file (see the table).
2. Change the `--color-accent` line (and `--color-accent-2`). Everything in that zone, including the animated background, follows.

### Where do registrations go?
Into your Google Sheet, in the **Registrations** tab. Contact form messages go to the **Messages** tab. **Keep the sheet private** (share it only with the coordinator): it holds names and phone numbers.

### If you change the Google Apps Script
After editing the script you must redeploy: **Deploy → Manage deployments → pencil icon → Version: New version → Deploy.** The link stays the same.

---

## Preview on your computer
1. Open the project folder in Cursor or VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**. (Do not double-click the file: the pages will not load properly that way.)

## Put it online (free)
1. Move `SPEC.md` and the `backend` folder out of the project folder (or delete them), so they are not published.
2. Go to **app.netlify.com/drop** and drag the whole project folder onto the page.
3. You get a link you can share. To update later, drag the folder in again.

Note: the registration link (`registerEndpoint`) is visible to anyone who views the site's code. That is normal for this kind of form. The Google Sheet itself stays private.

---

## If something looks wrong
- **A page or section is blank:** press **F12**, open the **Console** tab, and read the red line. It names the missing file or the typo.
- **My change doesn't show:** press **Ctrl+F5** to refresh without the cache.
- **After editing a data file the page broke:** check for a missing comma, quote or bracket right where you edited.
- **Registrations don't reach the sheet:** open the `/exec` link in a browser tab. It should show `"ok": true`. If not, redeploy the Apps Script (see above).

---

## File map

```
index.html            Home page
science.html          Science & Tech page
business.html         Business page
register.html         Registration form
about.html            About page
team.html             Team page
rules.html            Rules and study guides
schedule.html         Schedule
contact.html          Contact + message form
EDITING-GUIDE.md      This guide
backend/              Saved copy of the Google Apps Script (not used by the site)

css/base/             Reset, design tokens (variables.css), typography, layout
css/themes/           Colors and fonts for Home, Science, Business
css/backgrounds/      Animated background styles
css/components/       Navbar, footer, buttons, cards, modal, forms, filters, countdown, ticker
css/pages/            Page-specific layout (home, science, business, register, about, team, rules, schedule, contact, inner)

js/core/              Menu/footer, helpers (escape-html.js, theme-from-url.js)
js/components/        Countdown, modal, category browser, icons, form rules, sending forms, ticker
js/backgrounds/       Science particles, Business candlestick chart
js/pages/             The script for each page
js/data/              ALL the words and settings you edit (see the table above)

assets/               Logos, team photos, gallery images, study guide PDFs
```
# Epic Finsolve website: what changed

The design and wording are unchanged. Everything below is a fix. The file went from 306 KB to 104 KB.

## Speed
- The logo was embedded four times as a full-size 61 KB image. It is now one small WebP (about 5 KB) for the page and a 64 px PNG for the browser tab icon. This removes about 200 KB.
- The Montserrat font only draws the "EPIC FINSOLVE" wordmark. It now downloads only those letters and no longer blocks the page from showing.
- Logo images now have width and height set, so the layout doesn't jump while they load. The footer logo loads lazily.
- The partner strip stops animating when it's scrolled out of view.

## Mobile layout
- Loan cards, tiles, process steps, contact cards and footer columns could spill past the edge on small phones (320 px). They now always fit the screen.
- On small phones, "Self-employed" overflowed its button in the loan finder. Small screens now get slightly tighter spacing.
- The bottom action bar and page padding now leave room for the iPhone home bar and notch.
- When the mobile menu is open, the page behind it no longer scrolls, and the menu scrolls if the screen is short.

## SEO
- Added a canonical URL, Open Graph and Twitter tags (for link previews on WhatsApp and Facebook) and robots.
- Added structured data (schema.org FinancialService) with the address, phone, email and languages, which helps Google show the business in local results.
- Footer loan and advisory items now link to their sections, and the website address is a real link.

## Links
- The Call, WhatsApp and "Get my best offer" buttons used to work only after the script ran. They now have real phone and WhatsApp links built in.
- The Google Maps link now uses Google's current search URL and the full address with the PIN code.
- Partner logos load from a `logos/` folder. If a logo file is missing, the tile now shows the bank's name instead of an empty "LOGO" box.
- The footer year updates automatically.

## Accessibility
- Added a "Skip to content" link for keyboard users.
- Fixed colour contrast in five places. These are small shade changes:
  - the "Step 1–4" labels
  - the blue "Simplified." and the first stat
  - the white WhatsApp button
  - the button in the dark CIBIL panel
  - the paragraph text on the blue contact card
- Tapping the partner strip pauses it. It also pauses on hover and keyboard focus, as WCAG requires for moving content.
- The loan tabs are now linked to their card grid for screen readers.
- The EMI sliders now announce "₹10,00,000", "10.5% per year" and "5 years" instead of raw numbers.
- The CIBIL meter has a text description, and the partner lists are announced as lists.
- Added print styles.

## Still for you to fill in
- Stats: `[XX]+` tie-ups, `[X,XXX]+` customers, `₹[XX] Cr+` disbursed
- The three review placeholders
- Office hours `[9:30 AM – 6:30 PM]`
- Partner logo files in `logos/` (for example `logos/sbi.png`). Until they're added, the bank names show instead.
- The canonical and Open Graph tags assume the site will live at https://www.epicfinsolve.com/. Change them if the address is different.
- Consider adding a share image (og:image) once the site is hosted.

---

# Round 2: new features

All new sections use the existing neumorphic style and work on phones and desktop. The settings are in the `CONFIG` block near the top of the script, marked "New features".

## 1. Loan eligibility checker (`#eligibility`, after the EMI calculator)
- Visitors pick a loan type and city, then enter their monthly income and current EMIs. The page shows the estimated loan amount, the EMI they can afford, the rate and the tenure.
- It uses typical bank rules: 40–60% of income for all EMIs (FOIR), depending on income. Indicative rates and tenures are in `CONFIG.eligibility`. Change them to match your lenders.
- "Get this offer" opens WhatsApp with all the details. "Apply with these details" fills in the lead form.
- If the visitor's current EMIs are too high, the page suggests a balance transfer or debt consolidation.

## 2. Lead form (`#apply`)
- Fields: name, mobile (checked for a valid Indian 10-digit number), loan type, amount, city, best time to call and a consent tick box. A hidden field catches spam bots.
- **Works now:** on submit, WhatsApp opens with the enquiry ready to send to +91 94426 65664.
- **Google Sheets (optional):** follow the steps at the top of `google-apps-script.gs`, then paste the web-app URL into `leadWebhook`. Each enquiry is then also saved as a row, and you can turn on email alerts too. To use Sheets only, set `leadAlsoWhatsApp: false`.
- The header button now says "Apply now" and opens this form.

## 3. Document checklist (`#documents`)
- Covers Home, Mortgage (LAP), Personal, Car and Business / OD-CC loans, for salaried and self-employed people. Business loans show only the self-employed list.
- Visitors can tick off documents ("3 of 8 ready") and ask about documents on WhatsApp. You can edit the lists in `CONFIG.documents`.

## 4. Trust section (`#trust`) and FAQ (`#faq`)
- **Google rating tile** with "Read reviews" and "Write a review" links. These open a Google Maps search for now. Paste your Google Business links into `googleReviewsUrl` and `googleWriteReviewUrl`.
- **Registration tile:** GSTIN, Udyam and DSA code (placeholders).
- **"Who lends to you" tile:** explains that RBI-regulated banks and NBFCs sanction the loans and that Epic Finsolve is their DSA, plus a placeholder for your fee policy.
- **Six-question FAQ** (expand and collapse). Two answers have placeholders: approval time and fees.

## 5. Application status tracker (`#track`)
- The customer enters their mobile number and reference number and sees a five-step tracker: Documents received, Submitted to bank, Under review, Sanctioned, Disbursed.
- **Works now:** without a backend, it sends the status request to you on WhatsApp.
- **With Google Sheets:** paste the same Apps Script URL into `statusEndpoint`, then keep each customer's stage in the sheet's "Status" tab. The website shows status only when both the phone number and the reference number match, so nobody can look up a stranger by phone number alone.

## Navigation
- The menu now includes Eligibility, Documents, FAQ and Track (plus Apply on mobile). Partners and How it works were taken out of the desktop menu to make room, but both sections are still on the page.
- In the hero, "Calculate EMI" now reads "Check eligibility".
- The footer links to the checklist, tracker and FAQ.

## Needs your data or setup
- Google rating `[4.9]`, review count `[XX]` and your Google review links
- GSTIN, Udyam number and DSA codes
- Fee policy text, in the trust tile and the FAQ
- Typical approval times and nearby towns in the FAQ
- Eligibility rates and tenures, if yours differ
- The Google Sheets URL, if you want enquiries and status saved to Sheets. Until then, both use WhatsApp.
- Reference numbers for customers, so the tracker can find their file
- FAQ structured data for Google can be added once the FAQ placeholders are filled in.

---

# Round 3: lending partner logos
- The partner strip now shows the 57 lenders listed under "Brands who Trust Us" on andromedaloans.com, each with its logo: 13 banks first, then NBFCs, housing finance companies and fintechs.
- The logos are built into the page, so no `logos/` folder is needed. Each one is trimmed and placed on a white card inside the existing tile.
- To edit the list, change `banks` / `nbfcs` and `logos` in `CONFIG`.
- The page grew to about 360 KB because of the logo images.
- Consider updating the "[XX]+ bank & NBFC tie-ups" stat, for example to "55+".

---

# Round 4: business details and typeable EMI
- Stats: 120+ bank & NBFC tie-ups, 200+ customers served, ₹100+ Cr disbursed.
- Phone and WhatsApp: +91 96556 55704, used on every call button, WhatsApp link, the footer and the Google business details.
- Address: #32-A, Opp. Murugar Temple, Periyar Nagar, Hosur 635109, Tamil Nadu. The "Get directions" link points to it.
- Hours: Mon – Fri, 10 AM – 7 PM IST. These are also in the Google business details.
- The location changed from Krishnagiri to Hosur in the tagline, page title, link previews and Google details. Hosur is now first in the eligibility city list and the default city in the lead form. "Krishnagiri" is kept as a served area.
- EMI calculator: the loan amount, interest rate and tenure can now be typed as well as set with the sliders. Typed values can go beyond the slider range, up to ₹50 crore, 36% and 40 years.

---

# Round 5: agency credit
- Added "Designed and developed by Webapp Studio" with the Webapp Studio logo (standard colours, 24 px tall) at the bottom of the footer. It links to https://www.webappstudio.in in a new tab. It is centred on phones and right-aligned on desktop.

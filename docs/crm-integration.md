# Website → CRM lead intake

The website's lead form ("Apply in one minute") sends each enquiry straight to the CRM, where it shows up as a new lead with the source **Website lead**. From there the admin panel follows it up and assigns it to field staff or telecallers.

Until `crmLeadUrl` is set in `index.html`, the form keeps its current behaviour and opens WhatsApp with the enquiry.

## 1. Lead intake endpoint (the CRM builds this)

`POST {crmLeadUrl}` with `Content-Type: application/json`

```json
{
  "source": "Website lead",
  "channel": "website",
  "site_key": "pub_xxx",
  "name": "Ravi Kumar",
  "phone": "+919876543210",
  "loan_type": "Home Loan",
  "amount": 3730000,
  "city": "Hosur",
  "preferred_time": "Any time",
  "consent": true,
  "consent_text": "I agree that Epic Finsolve may call or WhatsApp me about my loan enquiry.",
  "eligibility": {
    "loan_type": "Home Loan", "monthly_income": 60000, "current_emis": 0,
    "estimated_amount": 3730000, "affordable_emi": 33000, "city": "Hosur"
  },
  "utm": { "source": null, "medium": null, "campaign": null },
  "referrer": null,
  "page_url": "https://epicfinolve.com/#apply",
  "submitted_at": "2026-12-22T11:59:36.860Z"
}
```

- `amount`, `city`, `eligibility`, `utm` and `referrer` can be `null`.
- `eligibility` is only filled in when the visitor came from the eligibility checker.
- `phone` is always a valid Indian mobile number in `+91XXXXXXXXXX` form.
- `loan_type` is one of: Home Loan, Mortgage Loan (LAP), Personal Loan, Unsecured Business Loan, Working Capital · OD / CC, Car & Vehicle Loan, Balance Transfer & Top-up, CIBIL score help, Other.
- `preferred_time` is one of: Any time, Morning, Afternoon, Evening.

**Success response:** HTTP 200 or 201 with `{ "ok": true, "reference": "EF-2412-0007" }`. `reference` is optional. If it's sent, the customer sees it and can use it in the status tracker.

**Error response:** any non-2xx status, or `{ "ok": false }`. The website then offers the customer a "Send it on WhatsApp instead" link, so no lead is lost. The website waits 12 seconds at most.

### What the CRM should do with it
- Create a lead with source = **Website lead**, status = New, unassigned, so it appears in the admin panel's queue for follow-up and assignment to field staff or a telecaller.
- De-duplicate by phone number. A repeat enquiry within a short window, such as 24 hours, should be added to the existing lead rather than creating a new one.
- Optionally notify the admin, for example by WhatsApp or email, when a website lead arrives.

### Security (this is a public endpoint)
- **CORS:** allow `POST` and `OPTIONS` from `https://epicfinolve.com` and `https://www.epicfinolve.com`, with the `Content-Type` header allowed. Answer the `OPTIONS` preflight with 204.
- `site_key` is a public identifier, not a secret, because anyone can read it in the page. Use it only to tag the source. Never give the website a key that can read or change CRM data.
- Rate-limit by IP address and by phone number, for example 5 per hour.
- Reject requests without `consent: true` or without a valid phone number.
- Treat every field as untrusted text. Escape it in the admin panel and cap the lengths: name 80, city 60.

## 2. Application status endpoint (optional, for "Track your application")

`GET {statusEndpoint}?action=status&phone=9876543210&ref=EF-2412-0007`

Response:

```json
{ "found": true, "stage": 3, "lender": "HDFC Bank", "note": "Valuation done", "updated": "22 Dec 2026" }
```

- `stage` runs from 1 to 5: 1 Documents received, 2 Submitted to bank, 3 Under review, 4 Sanctioned, 5 Disbursed.
- Return `{ "found": false }` unless **both** the phone number and the reference match, so nobody can look up another person's loan by phone number alone.
- Return only these fields. Never return the customer's name, the amount or any internal notes.
- Use the same CORS rules (GET from the two website origins) and rate limits.

## 3. Turning it on
In `index.html`, search for `crmLeadUrl` and fill in:

```js
crmLeadUrl: 'https://<crm-host>/api/public/leads',
crmSiteKey: 'pub_xxx',
statusEndpoint: 'https://<crm-host>/api/public/application-status',
```

Push to `main` and Hostinger deploys it automatically.

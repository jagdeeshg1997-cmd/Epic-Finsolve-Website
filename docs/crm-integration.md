# Website → CRM lead intake

The lead form ("Apply in one minute") sends each enquiry straight to the Epic Finsolve CRM. The CRM records it with the source **Website lead**, and the admin panel follows it up and assigns it to field staff or telecallers.

**Status:** the form is ready, but the switch is off. `crmLeadUrl` in `index.html` stays empty until the CRM confirms its address works. Until then the form opens WhatsApp, as before.

## Turning it on
In `index.html`, search for `crmLeadUrl` and set:

```js
crmLeadUrl: 'https://crm.epicfinolve.com/api.php?enquiry=1',
```

## What the form sends
A normal `fetch` POST with a `URLSearchParams` body, no custom headers and no key.

| Field | Value |
|---|---|
| `name` | 2–80 characters (checked on the page) |
| `phone` | 10-digit Indian mobile, cleaned to digits (e.g. `9876543210`) |
| `consent` | `yes` (the form can't be sent without the tick) |
| `loan` | option text, e.g. `Home Loan` |
| `amount` | whole rupees, digits only, or empty |
| `city` | up to 60 characters |
| `time` | `Any time`, `Morning`, `Afternoon` or `Evening` |
| `page` | address of the page |
| `website` | hidden spam field, sent empty |

## How the page handles the answer
- **200 `{"ok":true}`:** the visitor sees "We have received your enquiry… Our team will call you on …". If the CRM adds a `reference`, it's shown too.
- **400 `{"ok":false,"error":"…","field":"phone"}`:** the error appears beside that field (name, phone or consent). Other 400 errors appear under the form.
- **403, 429, 5xx, no connection or no answer within 12 seconds:** the visitor sees a "Send it on WhatsApp instead" link and the phone number, so no enquiry is lost.

## Hosting note
The CRM lives in `public_html/crm`, which serves `crm.epicfinolve.com`. The website repository ignores `crm/` (`.gitignore`). The website is deployed with Hostinger's Git *pull* deploy, which resets only the files the repository tracks and leaves `crm/` alone. Hostinger's GitHub auto-deploy was switched off until it's confirmed not to clear the folder.

## Status tracker (optional, later)
`GET {statusEndpoint}?action=status&phone=…&ref=…` → `{ "found": true, "stage": 1-5, "lender": "", "note": "", "updated": "" }`. Return `found: true` only when **both** the phone number and the reference match.

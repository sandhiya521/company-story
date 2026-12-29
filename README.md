# CompanyStory — Tarangini Packaging Private Limited

A responsive company-filings story dashboard built for the FileSure take-home assignment.

## Run locally
1. Keep `index.html`, `style.css`, `script.js`, and `filings.json` in the same folder.
2. Open the folder in VS Code.
3. Start the page with the Live Server extension (recommended). Fetching a local JSON file may not work when opening `index.html` directly as a `file://` URL.
4. Open the local URL shown by Live Server.

## Features
- Company profile overview and financial summary cards.
- Revenue and profit comparison, with all account values normalised to ₹ lakh.
- Company milestones displayed in date order.
- Data-quality flags for duplicate records, mixed units, missing FY 2020–21, revised accounts, and loan chronology.
- Searchable and filterable filing register.
- Responsive layout for mobile and desktop.
- Friendly error state if the JSON file cannot be loaded or is malformed.

## Data handling decisions
- For each financial year, the dashboard selects the record marked `Revised` when present; otherwise it selects the latest parseable filing date.
- The original filings remain visible in the filing register.
- Unit conversion: rupees ÷ 100,000; lakhs × 1; crores × 100. Values are displayed in ₹ lakh (or ₹ crore for readability).
- Missing FY 2020–21 is described as missing from the supplied dataset, not as proof of non-filing.
- The loan chronology flag compares the supplied `Loan repaid` and `Loan registered` dates for the same lender.
- Revenue changes are presented as review flags, not conclusions about business performance or fraud.
- Duplicate rows are not deleted from the source data.

## Limitations
This is a demonstration built from the supplied fictional JSON. It does not fetch live MCA records, verify filings against original documents, or provide legal, accounting, or credit advice. The chart uses a shared scale and is intended to show the overall pattern; small profit values may appear visually compressed.

## Before submission
- Test the page on desktop and mobile.
- Confirm every link opens without sign-in.
- Publish this folder using GitHub Pages, Netlify, or Vercel.
- Add your genuine, unedited AI chat exports as Markdown files inside `ai-chats/`. Do not use generated summaries as chat exports.
- Record your own demonstration video with your screen, face, and voice.

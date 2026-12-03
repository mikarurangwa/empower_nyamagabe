# Empower Nyamagabe

A donation platform that connects donors with vulnerable families in Nyamagabe District, Rwanda, who need help with **school fees** or **Mutuelle de Santé** (community health insurance).

- A local leader submits a family with its Ubudehe category and need. **A second person** (another leader in the same sector or the administrator) must approve it before donors can see it.
- Donors pay with Mobile Money or card through **Flutterwave**. Each payment is confirmed with Flutterwave and recorded against one family and one need.
- When a family's money is ready, the administrator pays the **school or health office directly** and records the payment with the **institution's receipt**. A second person checks the receipt before donors see the payment as done.
- The site works in **English and Kinyarwanda**.

Mission Capstone (BSE), African Leadership University, by Rurangwa Mika. Supervisor: Simeon Nsabyiyumva.

| | |
| --- | --- |
| Live site | https://empower-nyamagabe-o7k8.onrender.com (free plan: the first visit after a quiet period can take up to a minute) |
| Repository | https://github.com/mikarurangwa/empower_nyamagabe |
| Walkthrough video | https://youtu.be/iSh8eeXbMqQ |
| Technical report | [Technical_Report.pdf](Technical_Report.pdf) |

---

## Contents

1. [What the pilot does and does not do](#1-what-the-pilot-does-and-does-not-do)
2. [Requirements](#2-requirements)
3. [Install and run (step by step)](#3-install-and-run-step-by-step)
4. [Demo accounts](#4-demo-accounts)
5. [Try every feature](#5-try-every-feature)
6. [Run the tests](#6-run-the-tests)
7. [Deploy to Render with Turso](#7-deploy-to-render-with-turso)
8. [Configuration reference](#8-configuration-reference)
9. [Architecture](#9-architecture)
10. [Security safeguards](#10-security-safeguards)
11. [Why SQLite](#11-why-sqlite)
12. [API reference](#12-api-reference)
13. [Project structure](#13-project-structure)
14. [Troubleshooting](#14-troubleshooting)
15. [Changes after the defence](#15-changes-after-the-defence)

---

## 1. What the pilot does and does not do

The website and this README describe only what the code does.

| Does | Does not do yet |
| --- | --- |
| Two-person approval of every family, limited to the leader's sector, with a written reason for every rejection | Check households against the Imibereho registry; leaders enter the Ubudehe category themselves |
| Flutterwave checkout for Mobile Money and card, confirmed with Flutterwave's own record (status, reference, amount, currency) | Take real money: payments run in Flutterwave **test mode**, and every page shows a banner saying so |
| Records each payment to a school or health office with the institution's name, receipt number, date, channel and receipt file (PDF/JPG/PNG), and a SHA-256 fingerprint of the file | Send the money automatically: the administrator pays the institution outside the platform (bank, SACCO or Mobile Money merchant code), then records it here |
| A second person must confirm each payment record before donors see it; donors who gave to that family can open the receipt if names on it were covered | Let the school or health office log in to confirm the payment itself; the leader checks the receipt number by phone |
| English and Kinyarwanda on the public pages, sign-up, login, donor and leader dashboards | Fully translated admin screens (some admin labels stay in English). Kinyarwanda text should be reviewed by a native speaker before a wider launch |

## 2. Requirements

| What | Version | Notes |
| --- | --- | --- |
| Node.js | 20 or newer (developed and tested on 22 LTS) | https://nodejs.org. Check with `node -v` |
| npm | 10 or newer | Comes with Node.js. Check with `npm -v` |
| Git | any recent | To clone the repository |
| Database | SQLite 3.44 (bundled in the `sqlite3` package) | Nothing to install. Turso (hosted SQLite) is optional |
| Browser | Current Chrome, Edge, Firefox or Safari | Desktop or phone |
| Flutterwave | Test secret key | Only needed to open a real test checkout. Everything else works without it |

Main libraries (exact versions are pinned in `backend/package-lock.json`): Express 4.21, sqlite3 5.1, @libsql/client 0.18, bcryptjs 2.4, jsonwebtoken 9.0, helmet 7.2, express-rate-limit 7.5, express-validator 7.3, compression 1.8, axios 1.x, pdfkit 0.15, exceljs 4.4, nodemailer 6.10. The frontend is plain HTML, CSS and JavaScript with no framework and no build step.

## 3. Install and run (step by step)

**Step 1. Get the code**

```bash
git clone https://github.com/mikarurangwa/empower_nyamagabe.git
cd empower_nyamagabe/backend
```

**Step 2. Install the dependencies**

```bash
npm install
```

This takes about a minute. `sqlite3` downloads a prebuilt binary for Node 20 and 22 LTS on Windows, macOS and Linux; if it fails, see [Troubleshooting](#14-troubleshooting).

**Step 3. Create the settings file**

```bash
cp .env.example .env          # macOS / Linux
copy .env.example .env        # Windows (Command Prompt)
```

Open `backend/.env` and set at least:

- `JWT_SECRET`: any long random string. To make one: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `ADMIN_PASSWORD`: the password for the first admin account (`ADMIN_EMAIL` is its login)
- `FLW_SECRET_KEY`: optional; a Flutterwave **test** secret key if you want to open the test checkout

**Step 4. Load the demo data (recommended)**

```bash
npm run seed
```

This adds 6 local leaders in 3 sectors, 8 donors, 30 families (22 approved, 5 waiting, 3 rejected), 79 completed demo donations and 8 payments to schools and health offices (6 confirmed, 2 waiting for a check). Every person and household is invented and labelled "Demo". Families go through the real services, so all the rules apply. Running it twice does nothing; to start again, stop the server and delete `backend/empower_nyamagabe.db`.

**Step 5. Start the server**

```bash
npm start
```

You should see `Server running on http://localhost:3000`. Open that address. The backend serves the frontend too, so there is nothing else to start. Use `npm run dev` to restart automatically while editing.

## 4. Demo accounts

After `npm run seed`:

| Role | Log in with | Password | Choose on the login page |
| --- | --- | --- | --- |
| Administrator | `ADMIN_EMAIL` from `.env` (default `admin@empowernyamagabe.org`) | `ADMIN_PASSWORD` from `.env` | Admin |
| Leader, Gasaka (1) | `0788100001` | `Leader@2026` | Local leader |
| Leader, Gasaka (2) | `0788100002` | `Leader@2026` | Local leader |
| Leaders, Kitabi | `0788100003`, `0788100004` | `Leader@2026` | Local leader |
| Leaders, Tare | `0788100005`, `0788100006` | `Leader@2026` | Local leader |
| Donor | `aline@demo.rw` (also `patrick@`, `grace@`, `eric@`, `diane@`, `samuel@`, `ange@`, `olivier@demo.rw`) | `Donor@2026` | Donor |

The two leaders in each sector exist so the two-person rule can be tried: one submits or records, the other approves or confirms.

## 5. Try every feature

**Language.** Use the **EN | RW** switch in the header (or at the bottom of a dashboard menu). The choice is remembered.

**A. Verify a family (two-person rule)**
1. Log in as leader `0788100001` and click **Submit a family**. Fill in the form and send it.
2. Open it from the list: there is no Approve button, because you submitted it.
3. Log out, log in as leader `0788100002` (same sector), open the family and **Approve** it (or **Reject** with a reason).
4. Log in as a Kitabi leader (`0788100003`): the Gasaka family is not visible.
5. The approved family now appears on the home page under **Families you can help today**.

**B. Donate (Flutterwave test mode)**
1. Log in as `aline@demo.rw`, choose a family and click **Donate to this family**.
2. Enter an amount (at least 100 RWF, at most what the family still needs) and choose Mobile Money or card.
3. Pay on the Flutterwave page with Flutterwave's test details: https://developer.flutterwave.com/docs/integration-guides/testing-helpers (needs `FLW_SECRET_KEY`).
4. Back on the site, **My donations** shows the payment, its reference and a **Receipt**.

**C. Pay the school or health office and prove it**
1. Log in as leader `0788100001` and open **Payments to schools**. The first table lists families with donated money not yet paid out.
2. Click **Record payment**, fill in the institution, its receipt number, date and channel, and attach the receipt (PDF, JPG or PNG up to 2 MB). Tick "names covered" only if personal details on the file are hidden.
3. Log in as leader `0788100002`, open the record under **Payment records**, click **Open the receipt**, check it, and **Confirm payment** (or reject with a reason).
4. Log in as a donor who gave to that family: **My donations** shows *You paid → Need covered → School paid*, and the receipt page lists the institution, receipt number, date, fingerprint and (if names were covered) the receipt file.

**D. Reports**
Log in as admin: **Reports** (totals, money paid to institutions, money not yet paid out), **Payouts**, **Audit log** (every submission, decision, payment and payout with who and when), and CSV/Excel exports of families, donations and payouts. The public **Impact** page shows the same totals without anything that identifies a family.

## 6. Run the tests

```bash
cd backend
npm test                  # all 99 unit and integration tests
npm run test:unit         # business rules, ranking, classes, payout rules
npm run test:integration  # the whole API over HTTP with a fake payment gateway
npm run test:coverage     # the same tests with a line/branch coverage table
npm run test:load         # load test: 100 families, 5,000 donations, 20 parallel connections
```

Tests use Node's built-in test runner (nothing extra to install), run against an in-memory database, and never contact Flutterwave. The integration tests include the two-person rule for families and for payouts, sector limits, over-payment checks, receipt file checks, who may see a receipt file, and rate limits.

## 7. Deploy to Render with Turso

Render's free plan has no permanent disk, so the database lives on Turso (hosted SQLite).

1. Create a Turso database (https://turso.tech): `turso db create empower-nyamagabe`, then get `turso db show --url empower-nyamagabe` and `turso db tokens create empower-nyamagabe`.
2. On Render, choose **New > Blueprint** and point it at this repository. `render.yaml` sets up a Node 22 web service with root `backend`, `npm install`, `npm start` and a health check at `/api/public/health`.
3. Fill in the secret variables Render asks for: `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `APP_BASE_URL` (the Render address), `FLW_SECRET_KEY`, `FLW_WEBHOOK_SECRET_HASH`. `JWT_SECRET` is generated for you and `PAYMENTS_MODE` is `test`.
4. Optional, for a review copy: open the Render shell and run `npm run seed -- --force`.
5. In the Flutterwave dashboard, set the webhook URL to `https://<your-app>/api/payments/flutterwave/webhook` with the same secret hash.

## 8. Configuration reference

All settings are in `backend/.env` (see `backend/.env.example`).

| Variable | Needed | What it does |
| --- | --- | --- |
| `JWT_SECRET` | Yes | Signs login tokens |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Yes | First admin account (no default password) |
| `APP_BASE_URL` | In production | Public address for payment and email links |
| `FLW_SECRET_KEY` | For payments | Flutterwave secret key |
| `FLW_WEBHOOK_SECRET_HASH` | No | Verifies Flutterwave webhooks |
| `PAYMENTS_MODE` | No | `test` (default). The test banner disappears only if `live` **and** the key is not a test key |
| `DB_PATH` | No | SQLite file, default `./empower_nyamagabe.db` |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | No | Use Turso instead of the local file |
| `PORT` | No | Default `3000` |
| `API_RATE_LIMIT` | No | API requests per IP per 15 min, default `600` |
| `AUTH_RATE_LIMIT` | No | Login/sign-up/reset attempts per IP per 15 min, default `20` |
| `DONATION_RATE_LIMIT` | No | Donation attempts per donor per hour, default `20` |
| `UPLOAD_RATE_LIMIT` | No | Receipt uploads per user per hour, default `30` |
| `SMTP_*` | No | Email for receipts and password resets; without it, reset links print in the terminal |

## 9. Architecture

```
 Donor / Local leader / Administrator (browser, phone or laptop)
        │  HTTPS
        ▼
 Frontend: HTML5 + CSS + JavaScript (no build), EN/RW switch
        │  JSON over /api
        ▼
 Express 4 on Node.js 22 ── helmet · compression · rate limits · JWT auth · role checks
   routes → controllers → services (business rules) → models (SQL)
        │                       │
        ▼                       ▼
 SQLite 3 / Turso        Flutterwave v3 API (test mode): checkout, verify, webhook
 users · beneficiaries · donations · disbursements · audit_logs · password_resets
```

- **Models** extend `BaseModel`; all SQL lives in models.
- **Services** (`AuthService`, `FamilyService`, `DonationService`, `DisbursementService`, `ReportService`, `ExportService`, `ReceiptService`) hold the rules and get their models through the constructor (`src/services/index.js`).
- **Rules** that protect money and privacy are plain functions in `src/utils/familyRules.js`, `donationRules.js` and `disbursementRules.js`, so they are unit tested on their own.
- **`PaymentGateway`** is an abstract class; `FlutterwaveGateway` implements it and tests use `FakeGateway`.
- UML diagrams (use case, class, sequence, deployment, ERD) are in Chapter 3 of the technical report.

## 10. Security safeguards

| Threat | Safeguard | Where |
| --- | --- | --- |
| Password guessing | bcrypt hashes; 20 login/sign-up/reset attempts per IP per 15 min | `AuthService`, `authLimiter` |
| Request floods and scraping | 600 API requests per IP per 15 min | `apiLimiter` in `app.js` |
| Opening endless pending payments | 20 donation attempts per donor per hour | `donationLimiter` |
| Large or repeated uploads | 2 MB per receipt; 30 uploads per user per hour; 3 MB body limit only on that route, 100 KB elsewhere | `uploadLimiter`, `app.js` |
| Fake receipt files | Only PDF/JPG/PNG/WEBP, checked by the file's first bytes, served with `nosniff` and `no-store` | `disbursementRules.readProof` |
| One person approving their own work | Two-person rule for families and for payouts, enforced on the server | `familyRules`, `disbursementRules` |
| Leaders acting outside their area | Sector check on submit, review, record and confirm | same |
| Paying out money nobody gave | Payout ≤ completed donations minus payouts already recorded | `checkCanRecord` |
| Forged payment confirmations | Server asks Flutterwave and matches status, reference, amount and currency; webhook needs the secret hash; a donation can complete only once | `paymentMatches`, `markCompleted` |
| Leaking family identities | Public list has only code, sector, category and need; receipt files shown to donors only if marked as names covered | `Family.listVerified`, `getProof` |
| Common web attacks | helmet headers and Content-Security-Policy, all output escaped in the browser, parameterised SQL everywhere | `security.js`, `common.js`, models |
| Tampering with history | Audit log of every submission, decision, payment and payout | `audit_logs` |
| Card / Mobile Money data | Never touches our server; entered only on Flutterwave's page | `DonationService` |

## 11. Why SQLite

The panel asked whether SQLite suits a multi-user donation platform. For this pilot it does, with the settings below, and the code keeps the door open for a bigger database:

- **Load:** the load test (100 families, 5,000 donations, 20 parallel connections for 10 s) served the family list at 388 requests/s with a 95th-percentile time of 75 ms and the impact page at 202 requests/s (134 ms), with no errors, after the payout columns were added. A district pilot is far below that.
- **Concurrent use:** the connection turns on WAL mode (readers don't wait for writers), a 5-second busy timeout (a second writer waits instead of failing) and foreign keys (`src/config/database.js`).
- **Money safety:** state changes are single conditional `UPDATE ... WHERE status = 'pending'` statements, so a callback and a webhook arriving together cannot complete a donation twice, and a family or payout cannot be decided twice.
- **Hosting:** in production the same SQL runs on Turso (hosted, replicated SQLite) through `@libsql/client`, so data survives restarts.
- **Moving on:** all SQL sits in the model classes behind one `Database` class; moving to PostgreSQL means changing that class and a few SQLite-specific functions (`MIN(a, b)`, `CURRENT_TIMESTAMP` defaults). This is recommended before any district-wide launch.

## 12. API reference

All responses are JSON `{ success, ... }`. 🔒 = needs `Authorization: Bearer <token>`.

| Method and path | Who | What |
| --- | --- | --- |
| `POST /api/auth/signup` | Anyone | Create a donor account |
| `POST /api/auth/login` | Anyone | Log in; body `{ identifier, password, role }` |
| `GET /api/auth/me` 🔒 | Any user | Current user |
| `POST /api/auth/password-reset/request`, `/confirm` | Anyone | Password reset by email |
| `GET /api/families/verified` | Anyone | Approved families, ranked, with amounts raised and paid out |
| `POST /api/families/submit` 🔒 | Leader, admin | Submit a family |
| `GET /api/families/queue` 🔒 | Leader, admin | Families in the user's sector (all for admin) |
| `POST /api/families/:id/verify` 🔒 | Leader, admin | `{ decision: approve/reject, notes }` |
| `POST /api/donations/create` 🔒 | Donor | Start a payment; returns the Flutterwave checkout link |
| `GET /api/donations/user/:userId` 🔒 | That donor, admin | Donations with payout stage |
| `GET /api/donations/receipt/:txRef` (`/pdf`) 🔒 | That donor, admin | Receipt with payments to the institution |
| `GET /api/donations/status/:txRef` 🔒 | That donor, admin | Payment status |
| `GET /api/payments/flutterwave/callback` | Flutterwave | Redirect after checkout |
| `POST /api/payments/flutterwave/webhook` | Flutterwave | Server-to-server update |
| `GET /api/disbursements/payable` 🔒 | Leader, admin | Families with donated money left to pay out |
| `POST /api/disbursements` 🔒 | Leader, admin | Record a payment with its receipt file (base64) |
| `GET /api/disbursements/queue` 🔒 | Leader, admin | Payment records in the sector |
| `POST /api/disbursements/:id/review` 🔒 | Another leader, admin | `{ decision: confirm/reject, notes }` |
| `GET /api/disbursements/:id/proof` 🔒 | Leaders of the sector, admin, donors to the family (confirmed and names covered) | The receipt file |
| `GET /api/admin/reports/summary` 🔒 | Admin | Totals |
| `GET /api/admin/audit-logs` 🔒 | Admin | Latest 200 actions |
| `GET /api/admin/export/{families,donations,disbursements}.{csv,xlsx}` 🔒 | Admin | Exports |
| `GET/POST /api/admin/leaders` 🔒 | Admin | List / create leaders |
| `GET /api/public/impact` | Anyone | Public totals |
| `GET /api/public/config` | Anyone | Test-mode flag and languages |
| `GET /api/public/health` | Anyone | Health check |

A Postman collection is in `backend/Empower Nyamagabe API.postman_collection.json`.

## 13. Project structure

```
empower_nyamagabe/
├── backend/
│   ├── migrations/        001 tables · 002 indexes · 003 disbursements
│   ├── scripts/seed.js    Demo data
│   ├── src/
│   │   ├── config/        Settings, database connection (WAL, busy timeout), constants
│   │   ├── controllers/   Request in, service call, response out
│   │   ├── middlewares/   Auth, roles, helmet, rate limits, validation, errors
│   │   ├── models/        BaseModel + User, Family, Donation, Disbursement, AuditLog, Report, PasswordReset
│   │   ├── routes/        URL to controller mapping
│   │   ├── services/      Business logic, payment gateway, exporters, PDF receipts
│   │   └── utils/         Family, donation and disbursement rules, ranking, validators, errors
│   ├── tests/             unit/ · integration/ · performance/ · helpers/
│   ├── .env.example
│   ├── app.js             Express app
│   └── server.js          Connects the database, runs migrations, starts the server
├── frontend/
│   ├── css/styles.css
│   ├── js/                i18n.js (EN/RW) · common.js · one script per page or dashboard · payouts.js
│   └── *.html             Home with dashboards, login, sign-up, impact, receipt, legal pages
├── render.yaml            Render blueprint
└── Technical_Report.pdf
```

## 14. Troubleshooting

| Problem | Fix |
| --- | --- |
| `Missing from .env: JWT_SECRET` | Create `backend/.env` from `.env.example` (step 3) |
| `No admin account yet` | Set `ADMIN_PASSWORD` in `.env` and restart |
| `npm install` fails on `sqlite3` | Use Node 20 or 22 LTS; delete `node_modules` and run `npm install` again |
| Port 3000 is in use | Set `PORT=3001` in `.env`, or stop the other program |
| "Donate" says it cannot reach the payment provider | Add a Flutterwave **test** `FLW_SECRET_KEY` to `.env`; everything else works without it |
| Payment stays "pending" | Click **Check payment** in the donation form, or open **My donations** later; the server asks Flutterwave again |
| Live site shows "The server is waking up…" | Render's free plan sleeps when idle; wait up to a minute |
| Seed says the database already has families | Stop the server, delete `backend/empower_nyamagabe.db`, run `npm run seed` again |
| "Too many requests" while testing | Raise the limits in `.env` (section 8) and restart |
| Opened the HTML files with Live Server | Keep `npm start` running; the pages call `http://localhost:3000/api` |

## 15. Changes after the defence

| Panel feedback | What changed in the code |
| --- | --- |
| The site claimed donations pay school fees or health cover, but nothing showed the bill was paid | New disbursement step: payment to the institution recorded with its receipt, two-person check, donor tracker and receipt section; public wording rewritten to match; test-mode banner on every page |
| No Kinyarwanda | EN/RW switch on public pages, sign-up, login, donor and leader dashboards |
| Poor data loading | Loading placeholders, a message when the free server is waking up, a time limit with automatic retry and a **Try again** button instead of a silent empty list; gzip compression and caching |
| Only four admin records to review | `npm run seed` loads a full demo dataset |
| SQLite for a multi-user platform | WAL, busy timeout, foreign keys, single-statement state changes, justification above |
| Rate limiting and security not shown | API-wide, donation and upload rate limits added on top of login limits; safeguards table above |

## Licence

MIT

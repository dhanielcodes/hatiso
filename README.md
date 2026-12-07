# Hatiso (QApp)

Hatiso is a digital marketplace and personal finance dashboard. The public side lists services (airtime, data, electricity, cable TV, education, insurance…) and lets guests pay for them with Paystack. Signed-in users get a dashboard with spending analytics, transactions, banking, rewards, notifications, support and account settings.

This README is for frontend developers joining the project. It covers how to run the app, where things live, and the conventions for **endpoints**, **forms** and **buttons**. Please follow them so the codebase stays consistent.

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Folder structure](#folder-structure)
- [Routing and authentication](#routing-and-authentication)
- [Unfinished sign-ups (verification resume)](#unfinished-sign-ups-verification-resume)
- [Dashboard overview](#dashboard-overview)
- [Digital services](#digital-services)
- [Banks](#banks)
- [Support](#support)
- [Public pages redesign](#public-pages-redesign)
- [Contact form](#contact-form)
- [Legal pages and cookie consent](#legal-pages-and-cookie-consent)
- [Marketplace visit tracking](#marketplace-visit-tracking)
- [Home page configuration](#home-page-configuration)
- [Endpoint structure](#endpoint-structure)
- [Forms](#forms)
- [Buttons](#buttons)
- [Loading states](#loading-states)
- [State management](#state-management)
- [Errors and notifications](#errors-and-notifications)
- [Styling](#styling)
- [Motion and page transitions](#motion-and-page-transitions)
- [Conventions checklist](#conventions-checklist)

---

## Tech stack

| Concern | Library |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (pinned to 16.4.6; App Router, Turbopack) with React 19 |
| Language | TypeScript (strict), path alias `@/*` → project root |
| Styling | Tailwind CSS v4 |
| Server state / data fetching | [TanStack Query v5](https://tanstack.com/query) on top of an [axios](https://axios-http.com) client |
| Client state | [Zustand](https://zustand.docs.pmnd.rs) (session, UI, marketplace) |
| Forms | [Formik](https://formik.org) + [Yup](https://github.com/jquense/yup) |
| Toasts | [sonner](https://sonner.emilkowal.ski) |
| Icons | [lucide-react](https://lucide.dev) |
| Charts | chart.js |
| Payments | Paystack (`react-paystack`) |

> **Version:** Next.js and `eslint-config-next` are pinned to exactly 16.4.6. That upgrade from 16.4.3 was a security fix for a published advisory. `next.config.ts` sets `experimental.agentUpgrade: "security"`, alongside `agentFeedback`, so agent-run upgrades stay on security releases. Route types (`PageProps`, `LayoutProps`) are generated into `.next/types`; in a fresh checkout run `npx next typegen` (or start `next dev`) before `tsc --noEmit`.

> **Next.js 16 note:** this version has breaking changes from older Next.js (for example, route protection lives in `proxy.ts`, not `middleware.ts`). Read the bundled docs in `node_modules/next/dist/docs/` before using an API you haven't used in this version.

---

## Getting started

### Requirements

- Node.js 20+
- npm (the repo uses `package-lock.json`)

### Setup

```bash
npm install
```

```bash
cp .env.example .env.local
```

Then fill in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend base URL. All requests go through the axios client in `lib/api/axios.ts`. |
| `NEXT_PUBLIC_API_VERSION` | Version segment used in versioned routes, e.g. `v1` → `/api/v1/...`. |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key for checkout. Checkout shows an error without it. |

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on [http://localhost:3000](http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check the project (run before opening a PR) |

Only run one `next dev` per checkout. A second one in the same folder won't start.

---

## Folder structure

```text
.
├── app/                        # Routes (Next.js App Router). Pages stay thin.
│   ├── layout.tsx              # Root layout
│   ├── providers.tsx           # React Query client + <Toaster />
│   ├── page.tsx                # Marketplace home
│   ├── auth/                   # login, register, verify, forgot-password, reset-password
│   ├── services/               # Public service catalogue + [slug] checkout
│   ├── categories/[slug]/      # Category listing
│   ├── banks/                  # Banks directory
│   ├── contact/, contact-us/   # Contact pages
│   └── dashboard/              # Signed-in area (protected by proxy.ts)
│       ├── layout.tsx          # Sidebar + header shell
│       ├── page.tsx            # Overview
│       ├── analytics/  banking/  notifications/  profile/
│       ├── rewards/  services/  support/  support/tickets/[ticketId]/  transactions/[id]/
│
├── components/
│   ├── forms/                  # ⭐ Shared Formik fields, buttons and styles (see "Forms")
│   ├── ui/Skeleton.tsx         # ⭐ Shared loading skeletons (see "Loading states")
│   ├── dashboard/              # Dashboard page bodies (ProfilePage, SupportPage, …) + sidebar, charts, PromoCarousel
│   ├── services/               # Service checkout pieces (payment form, selectors, Paystack)
│   ├── support/                # Support enquiry form, transaction support modal, display helpers
│   ├── marketplace/            # Public site sections (Navbar, Hero, Footer, …)
│   ├── brand/HatisoLogo.tsx    # The Hatiso wordmark (use this for every logo)
│   └── auth/                   # Auth UI pieces (brand panel, OTP input, step indicator, …)
│
├── lib/
│   ├── api/                    # ⭐ Request functions, one file per backend domain (see "Endpoint structure")
│   │   ├── axios.ts            # Axios instance, interceptors, apiGet/apiPost/apiPut/apiPatch/apiDelete
│   │   ├── auth.ts             # Login, current user, profile, password, registration
│   │   ├── dashboard.ts        # Dashboard + analytics
│   │   ├── digitalServices.ts  # Categories, catalogue, orders, payments
│   │   ├── notifications.ts    # Notifications + notification settings
│   │   └── orders.ts           # Order history
│   ├── theme/theme.ts          # Colour themes and light/dark mode: THEMES, MODES, useTheme, useColorMode, setTheme, setMode (see "Styling")
│   ├── queries/                # ⭐ React Query hooks, one file per lib/api module (useAuth.ts ↔ auth.ts, …)
│   ├── store/                  # Zustand stores (authStore, uiStore, marketplaceStore)
│   ├── auth/session.ts         # Token/cookie persistence helpers
│   ├── auth/verification.ts    # Unfinished sign-up context (verify/resume flow)
│   ├── validation/             # Reusable Yup schemas (email, phone, password, amount, …)
│   └── constants/              # Static data (categories)
│
├── types/index.ts              # Shared types: ApiResponse<T>, ApiError, User, AuthState, …
├── proxy.ts                    # Route protection (redirects for /dashboard and auth pages)
├── public/                     # Static assets
│   └── brand/                  # Hatiso wordmark SVGs (carbon, graphite, cloud, white, black) + app icons
└── next.config.ts              # Next.js config (remote image hosts, Turbopack, …)
```

### Where does new code go?

| You're adding… | Put it in… |
| --- | --- |
| A new route | `app/<route>/page.tsx`, kept thin. It sets `metadata` and renders a component. |
| The UI for a dashboard page | `components/dashboard/<Name>Page.tsx` |
| A backend call | `lib/api/<domain>.ts` |
| A hook that uses it | `lib/queries/use<Domain>.ts` |
| A form input | Reuse `components/forms`. Only add a new field there if none fits. |
| A loading state | A skeleton from `components/ui/Skeleton.tsx`, never "Loading…" text |
| A reusable Yup rule | `lib/validation/schemas.ts` |
| A shared type | Next to its API function, or `types/index.ts` if it's app-wide |

Example of a thin route file:

```tsx
// app/dashboard/profile/page.tsx
import AccountPage from '@/components/dashboard/ProfilePage';

export const metadata = { title: 'Account | Hatiso' };

export default function DashboardAccountPage() {
  return <AccountPage />;
}
```

---

## Routing and authentication

- **Route protection** is handled in `proxy.ts`. It checks for the `hasito_auth_token` cookie:
  - `/dashboard/*` without a session → redirect to `/auth/login?redirect=<path>`
  - `/auth/login` or `/auth/register` with a session → redirect to `/dashboard`
- **Logging in** (`useAuthStore().login`) calls the login endpoint and saves the session through `lib/auth/session.ts`. The token goes to `localStorage` plus a cookie, so `proxy.ts` can see it. The store then loads the current user.
- **Every request** gets `Authorization: Bearer <token>` from the axios request interceptor.
- **On a `401`**, the response interceptor clears the session, resets the auth store and redirects to the login page.
- **Unknown URLs** show `app/not-found.tsx`: a "Page not found" page in the marketplace look (navbar, dark teal background, footer), returned with a 404 status. It also shows when a page calls `notFound()`. It has "Back to home", "Contact us" and quick links to airtime, data, electricity and banks (`SUGGESTIONS` in the file).

---

## Unfinished sign-ups (verification resume)

Someone who started signing up but never verified their email or phone is sent back to the code screen. They are never asked to create a second account.

- **`/auth/verify`** (`app/auth/verify/page.tsx`) is the Verify Contact screen. It reads the pending sign-up from `sessionStorage` (`hatiso_verification_context`: `userId`, `purpose`, `contact`, `codeSentAt`). It never stores a password or a code. Helpers are in `lib/auth/verification.ts`.
  - It uses the same layout as sign-up (step indicator on step 3), and the same "Account Verification" screen. With a saved sign-up, it shows `components/auth/VerifyContactPanel.tsx`: a six-digit code for `VERIFY_EMAIL` or `VERIFY_PHONE`, and "Click to resend code" after a 60-second wait. The wait survives a reload (it counts from `codeSentAt`).
  - Without one, it asks for the email or phone and calls `POST /api/public/users/user/resume-verification`. It only moves on when the response has `verificationRequired: true`. Otherwise it shows the same neutral message, so it never reveals whether an account exists.
  - After a correct code the account is active: the context is cleared and the user goes to `/auth/login`.
- **Login.** A correct password on an unverified account returns `409` with `data.error === 'verification_required'`, plus `userId` and `purpose`. The login page saves those and opens `/auth/verify`. This is not shown as a wrong-password error, and it gets no toast. Every other login error shows as before. The login page has no link to `/auth/verify`; users land there from login or sign-up.
- **Sign-up, two steps.** `/auth/register` has two steps (`StepIndicator`: 1 · Your details, 2 · Verify). Step 1 asks for the name, email or phone (Email/Phone tabs), password with the strength checklist, confirm password and the terms checkbox on one form; Continue creates the account and moves straight to the code. Going back from the code keeps the details and password filled in.
- **Sign-up, fresh.** Step 2 of `/auth/register` uses the same `VerifyContactPanel`, and the sign-up is also saved to `sessionStorage`, so `/auth/verify` can pick it up after a reload. After the code, the page signs in with the password from step 2 and shows the welcome modal. If that sign-in fails, it goes to `/auth/login` instead.
- **Sign-up, repeated.** If registering fails because the email or phone is taken (HTTP `409`, or a message like "already exists"), the page calls resume-verification. If `verificationRequired` is true, it continues to step 3 for that sign-up. If not, it shows the registration error.
- **Errors.** `ApiError` now carries `code` (the backend's `data.error`) and `data` (the raw `data` object). The axios interceptor never toasts `verification_required`, and it skips the toast for any request sent with `{ skipErrorToast: true }`. Register and resume-verification use that option because the page shows those errors itself.

---

## Dashboard overview

`app/dashboard/page.tsx` follows the dashboard design:
- **Header:** the date as "Wednesday, 25th November 2026", then "Welcome Back, <first name>". The top bar shows a grey avatar with a person icon when the user has no photo.
- **Hero:** the photo sits in a blob frame with floating service icons. The design's photo (a couple) isn't in the repo yet; set `HERO_IMAGE` at the top of the page when it arrives.
- **Offers carousel** (`components/dashboard/PromoCarousel.tsx`): three slides (5× points on data, ₦500 cash back, refer & earn) in orange, green and blue.
  - It cross-fades every 6s and pauses on hover or focus. It doesn't auto-rotate for users who prefer reduced motion.
  - The dots pick a slide. Slide copy, links and colours live in its `SLIDES` array.
- **Metrics:** labels and comparisons follow the selected period, e.g. "Spent this week" with "+ 12.4% from Last week". Transactions show the count difference ("+ 3 more"), and success rate shows "↑ 2.1%" (percentage points).
- **Spending overview:**
  - A green or red change pill shows "vs Last 7 days".
  - `SpendingChart` runs with `variant="overview"`: lower-case compact axis ("4m"), vertical gridlines only, and a card tooltip with the full date and amount.
  - Analytics still uses the default variant.
- **Digital Services usage:** a plain pie (`ServiceUsageChart`) with no labels on the chart; the legend beside it and the hover tooltip give each service and its share. Names and colours per service are in `SERVICE_META`.
- **Recent Transaction:** the last 5. Each row shows:
  - An icon for the service category (`serviceType`): phone for Airtime, signal for Data, Wi-Fi for Internet, bolt for Electricity, TV for Cable TV, cap for Education, shield for Insurance, dice for Betting, and a receipt for anything else. Icons and tints are in `SERVICE_ICONS` and match the Digital services page. In dark mode the circle uses the page background (`tone-44`), because some themes flatten the light tints to the card colour there. (Provider logos were dropped because the small images looked blurry.)
  - The recipient (falls back to the product name), with "Service - Provider" underneath. Provider names come from `PROVIDERS`.
  - A SUCCESS, PENDING or FAILED pill.
- **Reward points:** that card is commented out in the page and stays that way until rewards are ready.

## Digital services

`GET /digital-services/categories` returns API categories, not services. `lib/digitalServices/categoryServices.ts` turns each one into the services people see:

- `TELCO` gives two services: **Airtime** (`/categories/airtime`) and **Data** (`/categories/data`). Both fetch the TELCO catalogue, then `billersForService` keeps the products named "VTU" or "Airtime" for airtime and everything else for data. Billers left with no products are dropped.
- Airtime is in `SINGLE_PRODUCT_SERVICES`, so `ServicePaymentForm` gets `hideProductSelector` and uses the network's airtime product without showing "Select product".
- `INTERNET_SERVICES` (Smile, Spectranet) is its own service, **Internet Services** (`/categories/internet-services`).
- `DISCO`, `CABLE`, `EDUCATION`, `INSURANCE` and `OTHER_SERVICES` give one service each.
- The home "Popular Categories" cards, the service tabs, the dashboard Digital Services cards (`/dashboard/services`), the slug → category lookup (`CATEGORY_BY_SLUG`) and the form heading (`SERVICE_LABEL_BY_SLUG`) all read from this file, so add new services there.
- On the dashboard, the card's description, icon, colour and badge come from `serviceConfig` in `components/dashboard/DigitalServicesPage.tsx`, keyed by service slug. A service missing there doesn't get a card.

## Banks

The banks page (`/banks`), the home "Banks" section and the dashboard banking page (`/dashboard/banking`) all list banks from `GET /banks` through `useBanks` (`lib/queries/useBanks.ts`). Each shows a loading skeleton and a "Try again" message if the request fails. Shared helpers are in `lib/banks/bankDisplay.ts`:

- **Logo:** `components/banks/BankLogo.tsx` shows `logoUrl`. With no logo, it shows the bank's initials on its `primaryColor` (or dark teal).
- **Status:** `ACTIVE` reads as "Online". `MAINTENANCE` or `DEGRADED` is amber, and any other status is red and shown as the API sends it. The status filters on `/banks` and the dashboard tabs are built from the statuses the API returns.
- **Channels:** `channels` (e.g. `INTERNET_BANKING`) are shown as "Internet banking", and the `/banks` "Channels" filter is built from them.
- **Website:** the API doesn't return a website URL yet. "Continue to bank" uses `BANK_WEBSITES` (keyed by `bankIdentifier`), or `DEFAULT_BANK_URL` when a bank isn't listed there. Replace this once the API sends a URL.
- The home section shows the admin's featured banks from the page configuration, or the first 10 banks (`HOME_BANK_LIMIT`) when none are picked. See [Home page configuration](#home-page-configuration).

## Support

The dashboard support module uses the individual support API (`lib/api/support.ts`, hooks in `lib/queries/useSupport.ts`). All calls need the signed-in token.

| Screen | What it does | Endpoint |
| --- | --- | --- |
| Help Center tab (`/dashboard/support`) | Enquiry type dropdown and published help content | `GET /api/individual/support/options` |
| | Send an enquiry or complaint (`SupportEnquiryForm`) | `POST /api/individual/support/enquiries` |
| | Recent Support History, paged; each row opens its ticket | `GET /api/individual/support/history?page&size` |
| Feedback tab | 1–5 star rating and optional remark | `POST /api/individual/support/feedback` |
| Ticket page (`/dashboard/support/tickets/[ticketId]`) | Conversation, details and activity timeline | `GET /api/v1/support/tickets/{ticketId}` |
| | Reply (open tickets) | `POST /api/v1/support/tickets/{ticketId}/messages` |
| | Reopen with a reason (`RESOLVED` / `CLOSED` tickets) | `POST /api/v1/support/tickets/{ticketId}/reopen` |
| Transaction details ("Report an issue") | `TransactionSupportModal` raises a ticket for that transaction | `POST /api/individual/support/enquiries` |

- **Published content:** `HELP` entries show as "Helpful articles", `FAQ` entries replace the built-in FAQ list, `CONTACT` entries replace the built-in Contact Us list, and `TERMS` / `PRIVACY` entries with a URL show as links. With no published content, the built-in FAQs and contacts are shown.
- **Transaction support:** the modal starts with "Transaction issue" and today's date. It starts as a complaint when the transaction failed or is still pending. The enquiry endpoint has no transaction field, so the reference is added to the top of the remark (`Transaction reference: …`).
- **Transaction details page:** there is no single-transaction endpoint yet, so the transactions list saves the clicked row to `localStorage` (`transactionDetails`) and the details page reads it with `useSyncExternalStore`. On the server it renders a skeleton, then the details in the browser. If nothing is saved (e.g. the link was opened in a new browser), it shows "We couldn't find this transaction" with a link back to the list.
- **Idempotency:** each send uses an `Idempotency-Key` (`newIdempotencyKey()`). A retry after a failure reuses the key, and a new key is made after each success.
- **History paging:** the history endpoint returns no total, so "next page" is disabled when a page comes back short.
- **Messages:** the spec has no example message yet. A message counts as the customer's when its `authorType` / `senderType` says customer, or its author id matches the ticket's `customerId`; otherwise it shows as "Hatiso support".

---

## Public pages redesign

The landing, auth, service, contact, banks and 404 pages use the Hatiso redesign (brought over from `feat/new-ui-redesign`, then matched to the design team's final boards for the home and service pages). The signed-in dashboard isn't redesigned yet.

- **Brand palette:** Carbon, Graphite, Cloud and Silver, with the supporting greys (`bg-carbon`, `text-cloud`, `border-grey-700`…), plus `accent` / `highlight` for highlighted headline words and `status-success` / `status-warning` / `status-error`. They're defined in `app/theme.css` and are the same in every theme. The public pages render in Hatiso Monochrome (`BASE_THEME = 'hatiso'` in `lib/theme/theme.ts`).
- **White label:** set `NEXT_PUBLIC_ACCENT_COLOR` (see `.env.example` and `lib/theme/accent.ts`) to swap the accent for a bank's colour site-wide.
- **Corners** are tighter on public pages (`--radius-xl` 10px … `--radius-4xl` 16px in `app/globals.css`). The dashboard keeps Tailwind's defaults: its layout has `hz-classic-radius`.
- **Form fields:** the default `light` field is the new white Hatiso field (Grey 150 border, Carbon focus with a Silver ring). The dashboard layout wraps its pages in `FieldVariantProvider variant="dashboard"`, so dashboard fields keep their themed look (and follow dark mode) without passing `variant` everywhere.
- **Navbar** (`components/marketplace/Navbar.tsx`): Services, Banks and For Business on the left; Contact us, Sign in and "Create a new account" on the right; an account menu with a sign-out confirmation when signed in. There's no language switch: the site is English only.
- **Home page** (`app/page.tsx`), in order:
  - **Hero:** the headline on the left and two tiles on the right (every service, and banking). The headline rotates every 4.5s, the matching tile lights up with a progress bar, and picking a tile shows its message.
  - **Popular Categories:** five tiles to a row from the categories API, with the paid-receipt photo card on the right (`PROMO_IMAGE`).
  - **Banks:** "Bank the way you already do, just in one place" with up to 12 bank tiles and See all Banks. Tapping a tile opens `BankOpenDialog`.
  - **Solutions:** separate Personal and Business cards, one under the other (see Home page configuration).
  - **CTA:** "Ready when you are." with Create a free account and Pay a bill.
  - **Footer:** Digital Services, Business and Company columns, social links, Terms of use and Privacy policy.
- **Service pages** (`/services/<slug>`, `components/services/ServiceDetailPage.tsx`), all on Carbon:
  - The hero has a live receipt that follows the form.
  - Under it is "Select a service below to continue": a row of service tiles with round arrows (`ServiceTabsSelector`), where the chosen tile is Carbon.
  - Then comes one centred white form card (`ServicePaymentForm`, marketplace variant). The service name and a one-line prompt (`SERVICE_PROMPTS`) sit at the top. Select biller shows round logos on a grey panel (`ProviderSelector` with `look="circles"`), followed by the API's fields. Amount sits on a grey panel with six "Top up" amounts (`MARKETPLACE_QUICK_AMOUNTS`) and the amount field. The card ends with Email for receipt (optional) and Continue.
  - **After a successful payment** the receipt pops up (`PaymentSuccessDialog` with `ReceiptCard` from `components/services/PaymentReceipt.tsx`): amount paid, service, provider, recipient, amount, fee, total, payment method, date, payment and order references, and the email the copy went to. When the order already has a token or PIN from the provider (e.g. prepaid electricity) it shows at the top with a copy button, along with units and customer name when sent. **Print or save** prints only the receipt (`.hz-print-receipt` in `globals.css`), so it can be saved as a PDF. Signed-in users also get **View in transactions**. **Done** or the close (X) button closes it; the header with the close button stays pinned at the top while the receipt scrolls. The dashboard's Pay bills success step shows the same receipt in its pop-up, also with a pinned close button: **Make another payment** goes back to the first step of the same service, and **Done** closes the pop-up.
  - **Receipt email for the backend:** `emails/payment-receipt.html` is the same receipt as an email template (tables and inline styles for email clients, 520px wide, brand colours, no SVG). It uses Mustache-style placeholders (`{{totalPaid}}`, `{{paymentReference}}`, …) and `{{#name}}…{{/name}}` blocks for optional rows (token, customer, units, paid with, View in transactions). The comment at the top lists every variable. The backend needs to host a PNG of the logo for `{{logoUrl}}`, because Gmail and Outlook don't show SVG.
  - The form is keyed by biller and product, so it remounts when either changes. The card's entrance animation (`hz-rise`) sits on a wrapper outside it, so picking another biller doesn't replay it.
  - The dashboard's Pay bills screen uses the same form with `variant="dashboard"` and keeps its own look.
- **Auth pages** use `components/auth/AuthLayout.tsx` (form on the right, `AuthBrandPanel` photo panel on the left).
- **Password rules** (sign-up, reset password, and Profile → change password): at least 8 characters, one uppercase letter and one number, and no 3 or more consecutive characters, whether repeated (`aaa`, `@@@`, `111`) or in a sequence up or down (`123`, `789`, `abc`, `321`). The guide under the password field (`components/auth/PasswordStrength.tsx`) lists them and ticks each one off; a symbol is suggested but optional. The forms check the same rules, and the consecutive-character check is `hasConsecutiveRun()` in `lib/validation/schemas.ts`.

---

## Contact form

The public Contact form (`/contact`; `/contact-us` redirects there) is sent to `POST /api/public/expressions-of-interest`. No sign-in is needed.

It is for **businesses expressing interest** in working with Hatiso (billers, banks, partners), not customer support. The header ("Let's build with you.") and the subtext under "Register your interest" say so, and point customers who need help with a payment to Support in the dashboard. There's no topic picker: every enquiry is a business one. Phone is optional and only checked when filled in.

| Field | Form label | Notes |
| --- | --- | --- |
| `contactName` | Your name | Required |
| `contactRole` | Your role | Optional; left out when blank |
| `email` | Email address | Required |
| `phone` | Phone number | Required. Sent in international format: `0803 555 0212` becomes `+2348035550212` |
| `organisation` | Organisation | Required |
| `tenantType` | Organisation type | Required select: Bank, Fintech, Microfinance bank, Merchant, Other (`TENANT_TYPES`) |
| `country` | Country | Required; starts as Nigeria |
| `website` | Website | Optional; `example.com` is sent as `https://example.com` |
| `message` | Message | Required, 10 characters or more |

- **Code:** `lib/api/expressionsOfInterest.ts` (`submitExpressionOfInterest`, `buildExpressionOfInterest`, `toInternationalPhone`, `TENANT_TYPES`), the hook `useSubmitExpressionOfInterest` in `lib/queries/useExpressionsOfInterest.ts`, and `contactSchema` in `lib/validation/schemas.ts`.
- **Success:** the confirmation shows only after the API accepts the form, and the form is cleared.
- **Errors:** the API client shows the error toast, and the form keeps what was typed so it can be sent again.

---

## Legal pages and cookie consent

**Terms of use (`/terms`) and Privacy policy (`/privacy`)** are linked from the footer. On Create your account, the Terms of Service and Privacy Policy links open the text in a pop-up instead (`components/legal/LegalDialog.tsx`), so sign-up isn't lost; its **I agree** button ticks the agreement box.
- Both use `components/legal/LegalPage.tsx`: the dark header with the navbar, an "On this page" contents list (sticky beside the text on wide screens), numbered sections with anchors, and a link to Contact.
- The copy is **placeholder text**, and each page says so in a note at the top. The pages and the pop-up share one copy in `components/legal/legalContent.tsx` (`TERMS`, `PRIVACY`): replace the sections there with the signed-off text, and update the `updated` date.
- The Privacy policy's Cookies section has the id `cookies`, so `/privacy#cookies` opens it (the cookie banner links there).

**Cookie banner** (`components/CookieConsentBanner.tsx`, mounted in `app/providers.tsx` so it covers every page):
- It shows on a visitor's first visit until they choose **Accept all** or **Essential only**, then stays hidden.
- The choice is kept in this browser under the `localStorage` key `hasito_cookie_consent` (`'all'` or `'essential'`). If storage is blocked, the choice lasts for that visit only. To see the banner again, remove the key or clear the site's data.
- `lib/consent/cookieConsent.ts` has `getCookieConsent()`, `setCookieConsent()` and the `useCookieConsent()` hook. Analytics cookies should load only when the consent is `'all'`. [Marketplace visit tracking](#marketplace-visit-tracking) is the exception: it counts every visitor, and the banner and privacy policy say so.
- Nothing renders during server rendering, so the page doesn't flash the banner for visitors who already chose.

The navbar has no **language switch** (`uiStore` has no `language`); the site is English only.

---

## Marketplace visit tracking

Visits and sessions on the public pages are recorded for the admin (`lib/analytics/marketplaceVisits.ts`, run by `components/MarketplaceVisitTracker.tsx`, mounted in `app/providers.tsx` inside `<Suspense fallback={null}>`, because its `usePathname()` would otherwise block prerendering and fail `next build`). No sign-in is needed.

| Endpoint | When | Body |
|---|---|---|
| `POST /api/public/marketplace/visits/start` | A visitor opens the Marketplace, or their session has expired | `{}` the first time, then `{ "visitorToken": "…" }` |
| `POST /api/public/marketplace/visits/heartbeat` | Every `heartbeatSeconds` (30) while the page is visible | `{ "sessionToken": "…" }` |

- **Every visitor:** it runs on every public page whatever the visitor chose on the cookie banner, but never on `/dashboard`. The cookie banner and the privacy policy's Cookies section say so (visit counting with a random visitor ID).
- **Tokens:** the visitor token is kept in `localStorage` (`hasito_visitor_token`) for future visits. The session (`hasito_visit_session`: token, heartbeat and idle timeout, last recorded time) is kept in `sessionStorage`, so moving between pages or reloading continues the same session.
- **Heartbeats** stop while the tab is hidden and resume when it's visible again. A session expires after `idleTimeoutSeconds` (1800) without a heartbeat. After that, or if a heartbeat comes back `recorded: false` or is rejected, the next beat starts a new session with the saved visitor token.
- **Fails silently:** the calls use plain `fetch`, not `apiClient`, so there's no auth header, no error toast, and a failure can never sign anyone out. If the endpoints answer 404, tracking stops for the rest of that tab.

---

## Home page configuration

What every visitor sees on the home page (`/`) comes from `GET /api/public/marketplace/page-configuration` (public, no sign-in). Code: `lib/api/marketplace.ts`, hooks in `lib/queries/useMarketplace.ts`, and `components/marketplace/PageSection.tsx`.

| Section id | What it controls |
| --- | --- |
| `FEATURED_DIGITAL_SERVICES` | Popular Categories (`PopularCategories`) |
| `FEATURED_BANKS` | Banks section (`BanksSection`) |
| `AUDIENCE` | The Personal card of Solutions (`SolutionsSection`), anchor `/#personal` |
| `BUSINESS` | The Business card of Solutions, under the Personal card, anchor `/#business`. With neither card visible, the section is left out. |
| `CTA` | Call-to-action banner (`CtaBanner`) |

- **Page loader:** `components/marketplace/HomePageLoader.tsx` covers the whole home page (logo and spinner) until the configuration answers, then fades out, so visitors never see sections appear or disappear. Scrolling is locked while it shows. A failed load also ends it.
- **Only listed sections show.** Disabling a section in the admin removes it from `sections`, so a section shows only when it's listed with `visible: true`. If the configuration fails to load, every section shows, with no error toast.
- **Freshness:** the configuration is cached for a minute, so admin changes show on the next page load (or within a minute on a page left open).
- **Featured banks** (`featuredBanks`): bank ids from `GET /banks`. With a list, the Banks section shows only the visible ones, in the list's order. With an empty list it shows the first 10 banks, as before.
- **Featured services** (`featuredServices`): ids such as `AIRTIME`, `DATA`, `CABLE_TV`, `INTERNET_SERVICES`, `ELECTRICITY`, `EDUCATION`, `INSURANCE` and `OTHER_SERVICES` (each service's `featureId` in `lib/digitalServices/categoryServices.ts`). An API category (e.g. `TELCO`, giving Airtime and Data) or a service slug also match, ignoring case. With a list, the services grid shows only the visible ones, in the list's order, so a service left out of the list is hidden. With an empty list it shows every service.
- **Nothing left to show:** when a featured list is set but none of its entries can be shown (all hidden, or ids that no longer exist), that section is left out.
- **Hooks:** `useMarketplacePageConfiguration()` (cached for a minute), `useSectionVisible(id)`, and `pickFeatured(items, featured, idsOf)`.


**Solutions** (`components/marketplace/SolutionsSection.tsx`):
- Two separate cards, no tabs: Personal (`#personal`), then Business (`#business`) with more space above it. The navbar's **For Business** link (`/#business`) goes straight to the Business card from any page.
- The cards only render once the page configuration loads, so landing on `/#personal` or `/#business` scrolls to that card then. It stays on the card while sections above it finish loading, for up to 2 seconds or until the visitor scrolls.
- Each card is a carousel that changes every 4.2s and pauses on hover. All slides share one grid cell, so a card is always as tall as its tallest slide and the page doesn't move when the slide changes.
- Both Business slides use the dashboard image (`manage-your-transactions.png`) so they match.

---

## Endpoint structure

Every backend call goes through **three layers**. The dashboard page is the reference implementation.

```text
lib/api/<domain>.ts      →    lib/queries/use<Domain>.ts    →    page / component
typed request functions       React Query hooks                  uses hooks only
```

The full write-up with more examples is in [`lib/api/README.md`](lib/api/README.md).

### The response shape

Every endpoint responds with the same structure, typed as `ApiResponse<T>` in `types/index.ts`:

```ts
interface ApiResponse<T> {
  code: number;    // e.g. 200
  status: boolean; // false means the request failed
  data: T;         // the payload
}
```

### 1. Request functions (`lib/api/<domain>.ts`)

- Declare the request and response types in this file.
- Use the helpers from `lib/api/axios.ts` (`apiGet`, `apiPost`, `apiPut`, `apiPatch`, `apiDelete`). `apiPost` and `apiPut` take an optional axios config, for custom headers.
- **Return the full response as-is.** No unwrapping, `try/catch` or `status` checks here.
- Versioned routes use `` `/api/${process.env.NEXT_PUBLIC_API_VERSION}/...` ``. Public routes use `/api/public/...`.

```ts
// lib/api/auth.ts
import { apiGet, apiPut } from '@/lib/api/axios';
import type { ApiResponse } from '@/types';

export interface CurrentUserProfile {
  userId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
}

export function getCurrentUser() {
  return apiGet<ApiResponse<CurrentUserProfile>>(`/api/${process.env.NEXT_PUBLIC_API_VERSION}/users/me`);
}

export function updateProfile(payload: ProfileUpdatePayload) {
  return apiPut<ApiResponse<RegisterResponseData>>(`/api/${process.env.NEXT_PUBLIC_API_VERSION}/users/me`, payload);
}
```

### 2. Hooks (`lib/queries/use<Domain>.ts`)

The hooks file is named after its API module: `auth.ts` → `useAuth.ts`, `orders.ts` → `useOrders.ts`.

- **Reads** use `useQuery` with `select: (response) => response.data`, so components get the payload directly.
- **Writes** use `useMutation`. The `mutationFn` returns `.data`, and `onSuccess` invalidates the queries the write affects.
- **Query keys** are exported as constants (`currentUserQueryKey`, `notificationSettingsQueryKey`, …) so other hooks can invalidate them.

```ts
// lib/queries/useAuth.ts
export const currentUserQueryKey = ['current-user'] as const;

export function useCurrentUser() {
  return useQuery({
    queryKey: currentUserQueryKey,
    queryFn: getCurrentUser,
    select: (response) => response.data,
    staleTime: 60_000,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ProfileUpdatePayload) => updateProfile(payload).then((response) => response.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: currentUserQueryKey }),
  });
}
```

### 3. Pages and components

- **Only call hooks.** Never import request functions from `lib/api` into a component; import **types** only.
- **Read loading and error state from the hook** (`isLoading`, `isError`, `isPending`) instead of keeping your own flags.

```tsx
const { data: user, isLoading, isError, refetch } = useCurrentUser();
const updateProfile = useUpdateProfile();

await updateProfile.mutateAsync({ firstName, lastName, displayName, bio });
```

### Available hooks

| File | Hooks |
| --- | --- |
| `useBanks.ts` | `useBanks` (public `GET /banks?page=0&size=100`) |
| `useAuth.ts` | `useCurrentUser`, `useUpdateProfile`, `useResetPassword`, `useForgotPassword`, `useRecoverPassword`, `useRegister`, `useResumeVerification`, `useVerifyUser`, `useResendVerification` |
| `useDashboard.ts` | `useDashboard`, `useAnalytics`, `useAnalyticsCSV` |
| `useDigitalServices.ts` | `useDigitalServiceCategories`, `useDigitalServiceCatalogues`, `useCreateDigitalServiceOrder`, `useCreatePaymentQuote`, `useCreatePayment`, `useVerifyPayment` |
| `useNotifications.ts` | `useNotifications`, `useNotificationSettings`, `useUpdateNotificationSettings` |
| `useOrders.ts` | `useDigitalServiceOrders` |
| `useMarketplace.ts` | `useMarketplacePageConfiguration`, `useSectionVisible` (public `GET /api/public/marketplace/page-configuration`) |
| `useExpressionsOfInterest.ts` | `useSubmitExpressionOfInterest` (public `POST /api/public/expressions-of-interest`) |
| `useSupport.ts` | `useSupportOptions`, `useSupportHistory`, `useSupportTicket`, `useCreateSupportEnquiry`, `useSubmitSupportFeedback`, `useReplyToSupportTicket`, `useReopenSupportTicket` |

The checkout hooks take `authenticated` (default `false`): pass `true` on the dashboard to use the signed-in endpoints, and leave it off for guest checkout.

### Adding a new endpoint

1. Add the types and a function to `lib/api/<domain>.ts`. Create the file if the domain is new.
2. Add a `useQuery` or `useMutation` hook to `lib/queries/use<Domain>.ts`, with an exported query key.
3. Use the hook in your component.

---

## Forms

**Every form uses Formik, a Yup schema, and the shared components in `components/forms`.** Don't build forms from `useState` and raw `<input>`s.

### Available components

Import them from `@/components/forms`:

| Component | Use for |
| --- | --- |
| `TextField` | Text, email, etc. Supports `icon` (trailing) and `startIcon` (leading). |
| `PasswordField` | Password with a show/hide toggle |
| `PhoneField` | Phone numbers. `dialCode="+234"` shows a fixed prefix; `showCountryAffix` shows the NG flag. |
| `TextAreaField` | Multi-line text |
| `SelectField` | Native select. Takes `options: { value, label }[]` and `placeholder`. |
| `DateField` | Date picker (`minDate`, `maxDate`) |
| `NumberField` | Numbers (stored as a `number` by default) |
| `AmountField` | Naira amounts, formatted while typing |
| `MinorAmountField` | Naira entered by the user, stored in kobo |
| `CheckboxField` | Checkbox with a label |
| `SubmitButton` | Submit button that shows a spinner while Formik is submitting |
| `Button` | Non-submit actions (Cancel, Edit, Back…) |
| `FieldShell` | Label + error + hint wrapper, for building a new field |
| `useFormField` | Hook for building custom Formik-bound controls (see below) |

All fields take `name`, `label`, `required`, `hint`, and a `variant`:

| `variant` | Where |
| --- | --- |
| `light` (default) | Public marketplace pages |
| `auth` | Login, register and recovery screens |
| `dashboard` | Signed-in dashboard pages |
| `dark` | Dark panels |

### Example

```tsx
import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { PasswordField, SubmitButton, TextField } from '@/components/forms';
import { emailSchema } from '@/lib/validation';

type Values = { email: string; password: string };

const schema = Yup.object({
  email: emailSchema,
  password: Yup.string().required('Enter your password.'),
});

export function ExampleForm() {
  const mutation = useSomething(); // a hook from lib/queries

  const handleSubmit = async (values: Values, { resetForm }: FormikHelpers<Values>) => {
    await mutation.mutateAsync(values); // return/await the promise so the button shows its spinner
    resetForm();
  };

  return (
    <Formik<Values> initialValues={{ email: '', password: '' }} validationSchema={schema} onSubmit={handleSubmit}>
      <Form noValidate className="space-y-5">
        <TextField name="email" type="email" label="Email" required variant="dashboard" />
        <PasswordField name="password" label="Password" required variant="dashboard" />
        <SubmitButton variant="primary" loadingLabel="Saving…">Save</SubmitButton>
      </Form>
    </Formik>
  );
}
```

### How validation behaves

The shared fields handle this through `useFormField`. You don't need to configure anything:

- **Errors appear while typing.** A field counts as touched on its first change, not only on blur.
- **Errors show after a submit attempt**, even on fields the user never touched.
- **Errors match the current value.** Values are always validated against the new value.

Don't set `validateOnChange={false}` on a `<Formik>`: it brings back errors that lag behind what the user typed.

### Building a custom field

Use `useFormField` instead of Formik's `useField`. The support page's star rating is an example:

```tsx
import { useFormField } from '@/components/forms';

function RatingField({ name }: { name: string }) {
  const { field, setValue, error } = useFormField<number>(name);
  return (
    <>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-checked={field.value === n} onClick={() => setValue(n)}>
          ★
        </button>
      ))}
      {error && <p className="mt-2 text-xs text-rose-600">{error}</p>}
    </>
  );
}
```

`useFormField` returns:

- `field`: spread it on an input. Its `onChange` also marks the field touched.
- `setValue(v)`: validates the new value and marks the field touched.
- `markTouched()`: marks the field touched without validating.
- `hasError`, `error`, `meta`, `helpers`.

Don't call `helpers.setValue(x)` followed by `helpers.setTouched(true)`. In Formik that validates the previous value.

### Reusable rules

`lib/validation/schemas.ts` exports `emailSchema`, `phoneSchema`, `passwordSchema`, `requiredString()`, `amountSchema()`, `numberSchema()`, `dateSchema()` and full schemas such as `loginSchema` and `registerSchema`. Reuse them before writing new rules.

### OTP codes

Use `components/auth/OtpInput` (`value`, `onChange`, `length`, `hasError`) for verification codes. It is used in register, forgot-password and Banking.

- It handles fast typing, backspace across boxes, arrow keys and pasting a whole code.
- It tracks the latest value itself, so digits aren't lost when keys arrive faster than React re-renders.
- Clearing `value` from outside (for example after a rejected code) moves the cursor back to the first box.
- The boxes shrink below the `sm` breakpoint so six of them fit on a 375px screen.

### Not every input is a form

Search boxes and list filters (on Transactions, Notifications, Analytics, Banks…) don't submit anything. They stay as plain controlled inputs.

---

## Buttons

| Component | When |
| --- | --- |
| `SubmitButton` | The submit button inside a `<Formik>` form. It disables itself and shows a spinner while submitting. |
| `Button` | Any other action button. It defaults to `type="button"`. |

Both take `variant`, `size` and `fullWidth`, built from `buttonClass()` in `components/forms/styles.ts`:

| Prop | Values |
| --- | --- |
| `variant` | `primary` (orange), `secondary` (outlined), `ghost` (text) |
| `size` | `sm`, `md` (default), `lg` |
| `fullWidth` | `true` to stretch |

```tsx
<div className="flex justify-end gap-2">
  <Button variant="secondary" size="sm" onClick={onCancel}>Cancel</Button>
  <SubmitButton variant="primary" size="sm" loadingLabel="Saving…">Save</SubmitButton>
</div>
```

How `SubmitButton` uses `loadingLabel`:

- **Plain text:** shows the built-in spinner next to the text.
- **A JSX element:** shows the element as given.

If you leave `variant` off, `SubmitButton` adds no styles of its own, so you can style it fully with `className`. The auth pages do this.

For a new style that will be reused, add a variant to `buttonClass()` instead of copying long class strings.

---

## Loading states

**Every loading state is a skeleton.** Don't show "Loading…" text in cards, lists, charts or pages. Skeletons keep each card's shape, so the layout doesn't jump when data arrives. Everything lives in `components/ui/Skeleton.tsx`:

| Component | Use for |
| --- | --- |
| `Skeleton` | Base block. Size it with `className`. `strong` gives a darker shade for headline values; `tone="dark"` is for dark backgrounds. |
| `SkeletonGroup` | Wraps your own skeleton layout. Adds `role="status"` and a screen-reader label (`label="Loading …"`). |
| `MetricCardSkeleton` | Stat cards (label, big value, change line) |
| `ChartSkeleton` | Charts: `shape="bars"` (bar/line/area), `"donut"` (pass a square container) or `"heatmap"` |
| `ListSkeleton` | List rows (`rows`, `avatar`, `trailing`); `card` makes each row its own bordered card |
| `ProgressListSkeleton` | Label + value + progress bar rows (e.g. top providers) |
| `TableRowsSkeleton` | Table body rows. Render it inside `<tbody>` with `columns`. |
| `TextSkeleton` | A few lines of text |
| `FormSkeleton` | Label + input pairs, optional button |

```tsx
const { data, isLoading } = useDashboard(params);

{isLoading ? <ChartSkeleton shape="bars" label="Loading spending" /> : <SpendingChart data={data.spendingOverview} />}

{isLoading
  ? Array.from({ length: 4 }, (_, i) => <MetricCardSkeleton key={i} />)
  : metrics.map((m) => <MetricCard key={m.label} {...m} />)}
```

Rules:

- **Match the content.** Render the skeleton in the same container and size as the real content, inside the card's own header if it has one.
- **Custom layouts:** build them from `Skeleton` blocks inside one `SkeletonGroup`. See the Profile details skeleton for an example.
- **Don't nest groups.** One `SkeletonGroup` per loading region, so screen readers announce "Loading" once.
- **Button spinners are separate.** "Saving…" inside a button comes from `SubmitButton`'s `loadingLabel`, not from a skeleton.
- **Empty and error states are still text.** Skeletons are only for "still loading".

---

## State management

| Kind of state | Where it lives |
| --- | --- |
| Data from the backend | React Query, through hooks in `lib/queries` |
| Session (token, logged-in user, `login`, `logout`) | `lib/store/authStore.ts` (Zustand, persisted to `localStorage`) |
| UI state (mobile menu, toasts) | `lib/store/uiStore.ts` |
| Marketplace search / selected category | `lib/store/marketplaceStore.ts` |
| Form state | Formik |

Don't put API calls in Zustand stores. The auth store keeps `login` because it also persists the session, but every other account action is a hook in `useAuth.ts`.

The React Query defaults in `app/providers.tsx` are: retry once, no refetch on window focus.

---

## Errors and notifications

- **All failed requests reject with the same `ApiError` shape** (`{ message, statusCode, errors?, code?, data? }`, in `types/index.ts`). `code` is the backend's `data.error` (e.g. `verification_required`). The axios response interceptor does this for:
  - HTTP errors
  - responses with `status: false`, even when the HTTP status is 2xx
- **The interceptor shows the error toast for you** (sonner, top-right), except:
  - on `401`, where it logs the user out instead;
  - for `verification_required`, which the login page turns into a redirect;
  - for requests sent with `{ skipErrorToast: true }` (pass it as the axios config), where the page shows the error itself.
  - for **GET requests on the public pages** (anywhere outside `/dashboard`, `isPublicPageLoad` in `lib/api/axios.ts`). When the backend is down these used to fire one toast per request and per retry. Instead, the page shows `components/ApiUnavailable.tsx` where the data should be: "We can't reach Hatiso right now" (or a more specific title), "Please come back later, or try again now." and a **Try again** button. Try again calls every endpoint the page uses again (`queryClient.refetchQueries({ type: 'active' })`) and shows "Trying again…" while they load. It is used for Popular Categories (`tone="dark"`), the home Banks section, the `/banks` page and the service form on `/categories/[slug]` and the dashboard's Pay bills. Form submissions (payments, contact, sign-up) still toast as before.
  - Don't toast HTTP failures again in components.
  - Only toast errors your own code throws, such as `new Error(...)`. `ProfilePage` has a `notifyError` helper that does exactly this.
- **Success toasts are up to the component**: `toast.success('Profile updated.')`.

---

## Styling

- **Tailwind CSS v4**, configured through `app/globals.css`, with utility classes in JSX.
- **Font: Outfit** (the brand typeface from the Hatiso colour palette), loaded with `next/font/google` in `app/layout.tsx` as the `--font-outfit` variable, which `--font-sans` in `app/globals.css` points to. It's a variable font, so any weight from 100 to 900 works.
- **Colours are theme tokens, never raw hex.** Every colour is a Tailwind colour defined in `app/theme.css` (imported by `globals.css`), so the app can switch themes:
  - Write `bg-brand-361`, `text-tone-744`, `border-tone-98/60`, not `bg-[#E95312]`. Names are `<family>-<step>`: `brand` (orange accent), `ink` (teal/navy surfaces), `tone` (neutrals), `success`, `danger`, `warning`, `info`, `spot`. The step runs from 0 (white) to 1000 (black), like Tailwind shades.
  - The most-used ones: accent `brand-361` (#E95312) and `brand-305` (#FF6500), dark surface `ink-662` (#1B3C4A), headings `tone-744` (#20232A), muted text `ink-510` (#52617A) and `tone-405` (#7A7F8A), borders `tone-98` (#E6E3E0).
  - New colour: add a token to the `@theme` block in `theme.css` with its Classic value, and add its Hatiso value to the `[data-theme="hatiso"]` block (use only the brand palette there).
  - Use `bg-surface` for cards and panels, not `bg-white`. It's white in light mode and dark in dark mode. `text-tone-1000` is black, light in dark mode.
  - Third-party logo colours (`BillerLogo`: MTN, Glo, Airtel…) are tokens too, but no theme overrides them.
  - On a button filled with an accent colour, use `text-on-brand` for the label, not `text-white`. It stays white, except in Hatiso on dark surfaces, where the button turns Cloud and the label turns Carbon.
  - For a selected or active control (chosen tab or filter chip, request type, your own chat bubble), use `bg-selected text-on-selected` (and `border-selected`), not a dark `bg-ink-*` with `text-white`. It's the theme's dark panel colour with white text in light mode, and a light fill (Cloud in Hatiso) with a dark label in dark mode, where dark panels stay dark and a dark selected state would vanish.
  - Slate greys and the few Tailwind orange/cyan classes are re-pointed for Hatiso in `globals.css`.
- **Themes and mode** (Profile → **Appearance**), defined in `lib/theme/theme.ts`. Appearance has a **Mode** switch (Light, Dark or Match device, `MODES`) above the **Theme** cards (Hatiso Monochrome, Ocean, Forest, Plum: `THEMES`). Every theme has a light and a dark version, and the cards preview the mode on screen. Both only change the signed-in dashboard (`/dashboard/*`), which uses Hatiso Monochrome in light mode until the user picks otherwise (`DEFAULT_THEME`, `DEFAULT_MODE`); the landing, marketing and auth pages always use Hatiso Monochrome in light mode (`BASE_THEME`, also what the server renders).
  - **Hatiso Monochrome** (the dashboard default, marked "Default" in Appearance): the brand palette from Hatiso Brand Essentials. Carbon is the accent and dark surface, Graphite is used for hover and secondary surfaces, Cloud for light backgrounds, the supporting greys for text and borders, and the brand status colours for success, error and warning. Inside dark areas (any element with a dark `ink`/`tone` background), accents turn Cloud so they stay visible.
  - **Classic**: the original teal-and-orange look. It's commented out of `THEMES`, so it no longer shows in Appearance; a browser that had it saved falls back to the default theme. Its tokens stay in `theme.css` as the base the other themes build on.
  - **Dark mode** (`[data-theme="<id>"][data-mode="dark"]` blocks at the end of `theme.css`):
    - **Hatiso Monochrome dark**: no orange or teal. The page background (`tone-44`) is Carbon, cards (`surface`) are Graphite, borders are grey-800, muted text is grey-400 and headings are Cloud; every tint and text token snaps to a brand grey. The accent (`brand-*`) is Cloud with Carbon labels (`on-brand`), as on Hatiso's dark areas. Status colours are the only colours, brightened for Graphite. Hatiso's "light card inside a dark area" rule applies in light mode only. The spending line is Cloud on grey-900 gridlines and the Analytics heatmap runs from grey-900 (quiet) to Cloud (busy).
    - **Classic dark**: Classic flipped to dark surfaces with light text. The orange accent stays, pale tints become dark tints of the same hue, and status colours are brightened.
    - **Ocean, Forest and Plum dark**: Classic dark with its pale accent tints and light text rotated to the theme's hue in OKLCH; each keeps its own accent.
    - In every dark version, panels that are dark in the design (sidebar, banners: any element with a dark `ink`/`tone` background) keep the theme's light-mode colours, including the Tailwind `slate`, `red` and `rose` shades, so sidebar text and hover states stay light. Slate, `red-50`/`rose-50` and `color-scheme` are switched elsewhere.
  - **Ocean** (blue), **Forest** (green) and **Plum** (violet): Classic with the accent (`brand-*`) and surface (`ink-*`) colours shifted to a new hue. Lightness and saturation stay the same, so contrast matches Classic. Warm neutral tints follow the surface hue; status and info colours don't change.
  - Both choices are saved per browser in `localStorage` (`hatiso_theme`, `hatiso_mode`) and applied as `<html data-theme data-mode>`. "Match device" follows `prefers-color-scheme` and switches live. The old "Dark" theme (a saved `hatiso_theme` of `dark`) becomes Hatiso Monochrome in dark mode:
    - On a full page load under `/dashboard`, the inline script in `app/layout.tsx` (`THEME_INIT_SCRIPT`) sets both before the first paint (the saved choices, or Hatiso light if nothing valid is saved), so there's no flash.
    - On client-side navigation, `useDashboardTheme()` in `app/dashboard/layout.tsx` applies the saved theme and mode when the dashboard opens and puts Classic light back when the user leaves it.
    - Other open dashboard tabs follow along.
  - `useTheme()` returns the active theme, `useColorMode()` the mode on screen, and `useModeChoice()` the saved choice including Match device. Canvas charts can't read CSS variables, so `SpendingChart` and the Analytics heatmap pick colours per theme and mode (ticks, gridlines and heatmap from the dark tokens in dark mode, hand-picked for Hatiso, read from the accent tokens with `themeColor()` for the hue themes, with the Classic colours as fallbacks). Categorical chart colours (one per service) and bank brand colours don't change.
  - Adding a theme: add it to `THEMES` (id, name, description, light and dark preview swatches), add a `[data-theme="<id>"]` block of token values in `theme.css`, and a `[data-theme="<id>"][data-mode="dark"]` block plus its dark-panel block for dark mode. The hue-theme blocks at the end of `theme.css` were generated by rotating the Classic `brand-*`/`ink-*` values in OKLCH, which is the quickest way to make another one.
- **Form and button styles live in `components/forms/styles.ts`** (`fieldControlClass`, `fieldLabelClass`, `buttonClass`, …). Use these rather than copying class strings.
- **Charts** are Chart.js wrappers in `components/dashboard/DashboardCharts.tsx`:
  - `SpendingChart`: line/area chart.
  - `ServiceUsageChart`: a pie by default; pass `donut` for the ring with rounded segments used on Analytics.
- **Chart tooltips** for hand-drawn (SVG/HTML) charts use `components/ui/ChartTooltip.tsx`:
  - Props: `x`/`y` (the anchor point), `title`, `rows` (`label`, `value`, optional `color` swatch and `dashed`), `edge` and `placement`.
  - `tooltipEdge(index, count)` returns the `edge` that keeps the card inside the chart near the left and right sides.
  - `placement="below"` opens the card under the anchor. Use it where the chart sits in a scroll container (`overflow-x-auto` also clips vertically), as the heatmap's top rows do.
  - Analytics period: opens on **All time** (`ALL_TIME_FROM`, 1 Jan 2026, to today, by month). The select also has Last 7 days, Last 30 days, Last month (the previous calendar month, by week) and Last 6 months; the date button sets a custom range.
  - Analytics "This month vs last month": hover or move along the chart (or focus it and use ← / →) to see the day with both months' running totals. A guide line and dots mark the day.
  - Analytics "When you pay": hover or tab to a cell to see the day, time of day and number of payments.
- **Auth brand panel** (`components/auth/AuthBrandPanel.tsx`) is the left side of login, register and forgot-password on desktop:
  - It stays in the viewport while the form scrolls, and the photo frame shrinks to fit shorter screens.
  - Photos live in the `SLIDES` array (`src`, `alt`, plus `position` and `zoom` to set the crop). They cross-fade inside a squircle frame every 6s.
  - Picking a slide with the dots or a swipe restarts the countdown, and it pauses while the tab is in the background.
  - The floating icon bubbles use the `auth-float*` animations in `globals.css`, which turn off when reduced motion is preferred.
- **Guest sign-up invite** (`components/marketplace/CustomerInvitePopup.tsx`):
  - When a guest closes the payment receipt on a service page ("Make another payment" or "Return to marketplace"), `ServiceDetailPage` shows the "Ready to make it official?" popup before continuing.
  - Its buttons link to `/auth/login` and `/auth/register`. Closing it (✕, Escape or the backdrop) carries on where the guest was going.
  - `shouldInviteGuest(isAuthenticated)` skips logged-in users, and guests who already saw it this browser session (`sessionStorage` key `hasito_invite_shown`).
- **Logo:** always use `components/brand/HatisoLogo.tsx`. Don't paste logo SVG into components.
  - It renders `public/brand/hatiso-logo-<variant>.svg`. Pick the variant by background, following the brand palette: `cloud` (#F1F2F4) on dark (navbar, footer, dashboard sidebar, auth brand panel, hero card), and `carbon` (#12151A) on light (mobile auth header, invite popup). `graphite`, `white` and `black` are also there.
  - Props: `height` (width follows the artwork), `href` (defaults to `/`; `null` for a plain image), `priority`.
- **Favicons and app icons** use the "cloud on carbon" set: `app/favicon.ico`, `app/icon.svg` and `app/apple-icon.png` (Next.js file conventions), the matching copies in `public/` referenced by `metadata.icons`, and the Android icons in `public/brand/icons/` listed in `app/manifest.ts`. The other icon sets (carbon on white, cloud on graphite, graphite on cloud, white on black) aren't in the repo; swap the files from the brand pack to change them.
- **Icons** come from `lucide-react`.
- **Remote images** must come from a host listed under `images.remotePatterns` in `next.config.ts`.

---

## Motion and page transitions

**Page transitions** use React's `<ViewTransition>` (React 19.3; Next.js runs every navigation as a transition, so no config is needed).

- `components/motion/PageTransition.tsx` wraps a route's content: the old page fades out (140ms) and the new one fades in and rises 14px (`.hz-page` in `app/globals.css`).
- It's used by route templates, which remount when the segment under them changes: `app/template.tsx` (top-level routes), `app/auth/template.tsx`, `app/services/template.tsx`, `app/categories/template.tsx`, `app/dashboard/template.tsx`, `app/dashboard/transactions/template.tsx` and `app/dashboard/support/template.tsx`.
- **Adding a route group whose pages share a parent segment?** Give it a `template.tsx` that renders `<PageTransition>`, or moving between its pages won't animate.
- The dashboard template sits inside the dashboard layout, so only the content area moves; the sidebar and top bar stay still.
- The default whole-page crossfade is off (`::view-transition-old(root)`), and clicks pass through while a transition runs. Browsers without the View Transitions API just swap pages.

**Animation classes** (in `app/globals.css`):

| Class | What it does | Used on |
| --- | --- | --- |
| `hz-rise` | Fades in and rises; set `[--d:N]` for an N × 90ms delay | Dashboard rows, the home hero carousel |
| `hz-stagger` | Its children rise one after another | Home hero text, dashboard greeting, metric cards |
| `hz-reveal` | Rises as it scrolls into view (scroll-driven; browsers without support show it straight away) | Home section headings, categories grid, bank tiles, Solutions, CTA |
| `hz-dialog` | The backdrop fades in and the panel (its first child) pops up | Every modal overlay |
| `hz-lift` | Rises with a shadow on hover | Bank tiles, metric cards |
| `hz-press` | Presses in on click; an `.hz-arrow` icon nudges on hover | `Button` / `SubmitButton` (via `buttonClass()`), CTA buttons |
| `hz-pop`, `hz-swap`, `hz-bar`, `hz-grow`, `hz-float` | Menus, content swapped in place, chart and progress bars, a gentle bob | Navbar menus, the home hero headline, available |
| `hz-card`, `hz-ping`, `hz-unveil`, `hz-zoom`, `hz-fill`, `hz-lift-dark` | Pops in then floats, a live dot, photo reveal, a progress bar (`--fill-ms`), dark cards on hover | Receipt cards on the home and service pages, the hero tiles' progress bars |
| `hz-eyebrow` | The small uppercase label above a heading (no leading dash) | Public pages |
| `hz-loader` | The home page loader: a light sweep across the wordmark, then the panel lifts away | `HomePageLoader` |

- `hz-reveal` and `hz-rise` animate the CSS `translate` property, which Tailwind v4's `translate-*` / `hover:-translate-y-*` utilities also use. Don't put them on an element that lifts with those; put them on its container (as the categories grid does).
- While the home page loader shows, the page's own animations are paused, so the hero animates in as it lifts.
- Everything is off for users who prefer reduced motion, including page transitions.

---

## Conventions checklist

Before opening a PR:

- [ ] Backend calls live in `lib/api/<domain>.ts`, return `ApiResponse<T>`, and are only used through hooks in `lib/queries/use<Domain>.ts`
- [ ] Components import only **types** from `lib/api`
- [ ] Mutations invalidate the queries they change
- [ ] Forms use Formik, a Yup schema and `components/forms` fields; custom controls use `useFormField`
- [ ] Submit buttons are `SubmitButton`; other buttons are `Button`
- [ ] Loading states use the skeletons in `components/ui/Skeleton.tsx`, never "Loading…" text
- [ ] No duplicate error toasts for HTTP failures
- [ ] **This README is updated in the same change** for any new feature, route, endpoint, hook, form component, button variant, env var or convention (and `lib/api/README.md` for endpoint-layer changes)
- [ ] `npx tsc --noEmit` and `npm run lint` show no new problems

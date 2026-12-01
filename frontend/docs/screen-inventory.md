# ReWearMY screen inventory and status vocabulary

One list of screens, each with a number, owner and fields. Derived from the code in `src/routes/AppRoutes.jsx` and `src/config/`. The project document's and mockup board's own numbering are not in this repo, so the numbers below are the reference until someone reconciles them against the PDF.

## Numbering

`S` + two digits, in buyer-flow order. Mockup and PDF numbers are listed in the last column when known. Do not renumber an existing screen; add new ones at the end of their group.

## Screens (Person 1: User & Marketplace)

| # | Screen | Route | Access | Layout | Owner | Key fields / content | Mockup / PDF ref |
|---|---|---|---|---|---|---|---|
| S01 | Marketplace | `/marketplace` | public | PublicLayout | Person 1 | Search, filter panel (category, size, condition, price), sort, product grid | Mockup 4 / PDF "Screen 3" |
| S02 | Product Details | `/marketplace/:id` | public (enquiring needs login) | PublicLayout | Person 1 | Gallery, title, price, size, condition badge, AI condition report, enquiry panel | Mockup 5 / PDF 19 |
| S03 | Login / Register | `/login`, `/register` | public | PublicLayout | Person 1 | Email, password, submit, social buttons (disabled until Supabase providers are set) | — |
| S04 | Submit Enquiry | panel on S02 | login required | PublicLayout | Person 1 | Message field, "Send enquiry / Reserve" (no payment note) | — |
| S05 | My enquiries | `/enquiries` | login required | AccountLayout | Person 1 | Status tabs (`?status=`), enquiry cards, cancel (pending only) | PDF "View Status" (per the chat) |
| S06 | Dashboard | `/dashboard` | login required | AccountLayout | Person 1 | Enquiry summary, recent enquiries | — |
| S07 | Landing | `/` | public | PublicLayout | Person 1 | Hero, "how it works" (`#how-it-works`), featured listings | — |
| S08 | Not found | `*` | public | PublicLayout | Person 1 | Fallback | — |

Dev-only previews (`/dev/design-system`, `/dev/account-layout`) are not product screens. Remove or hide them before the demo.

### Other modules (placeholders, owned by teammates)

| Screen | Owner | Status |
|---|---|---|
| Seller enquiry handling | Teammate (seller side) | Not built here. Owns the `accepted` / `declined` transitions |
| ReGive / donation, NGO pages | Other module | Tiles show "Coming soon" |
| Admin | Other module | Not built here |

### Out of scope in the repo today

Cart, checkout, payment, order tracking (mockup 6–8 in the mockup board) are **not** in this module. `README.md` ("Scope notes") says there is no payment: "Send enquiry / Reserve" only creates an enquiry. Decide before the team builds them whether they are in scope; the codebase description says otherwise.

## Status vocabulary

Single source: `src/config/status.js` (labels and colours) and `src/config/condition.js` (condition). Change them there only.

| Domain | Values | Meaning | Who sets it |
|---|---|---|---|
| Enquiry | `pending` | Buyer sent it, awaiting seller | Buyer creates |
| Enquiry | `accepted` | Seller accepted (reservation) | Seller |
| Enquiry | `declined` | Seller declined | Seller |
| Enquiry | `cancelled` | Buyer withdrew (only from `pending`) | Buyer |
| Listing | `available` | Can be enquired about | Seller / system |
| Listing | `reserved` | An enquiry was accepted | System |
| Listing | `sold` | Handover done | Seller |
| Condition | `like_new`, `good`, `fair` | Grade shown on listing | Seller / AI proposal |
| AI report | `pending`, `completed`, `failed` | CNN analysis state; `null` until analysed | Backend |

These enquiry values are still a proposal (noted in `status.js`). Confirm with the seller-side teammate and the backend developer before they are treated as the contract.

## Shared foundation (all three developers depend on it)

- **Tokens:** `src/styles/index.css` (`@theme`): colours (`primary` `#174C3A`, `sage`, `canvas`, `ink`), radius, shadows.
- **UI components:** `src/components/ui/` (Button, Input, Select, Textarea, FormField, Badge, StatusBadge, Card, Drawer, EmptyState, and others).
- **Navigation:** `src/config/navigation.js` (public navbar links, account sidebar links, footer). Role-based menus: public links vs `ACCOUNT_NAV_LINKS` for signed-in users. Seller and admin menus are not yet defined.

## Buyer flow status

Marketplace → Product Details → Login (returns to the product via `state.from`) → Submit Enquiry → My enquiries. Wired in code and in mock mode. `npm run build` passes. Not yet clicked through in a browser against Supabase.

## Person 2: Seller & Donor (status against the acceptance checklist)

Frontend screens are built in mock mode. The backend (FastAPI, Person 2's endpoints) is not in this repository, so every call in `src/services/clothingService.js` has a live branch that will only work once that backend exists.

| # | Screen | Route | Status |
|---|---|---|---|
| 5 | Clothing Capture | `/sell/capture` | Built. Front and back photos required, close-up optional |
| 6 | AI Assessment Result | `/sell/items/:id/assessment` | Built. Polls the assessment; grade and defects come from the response |
| 7 | Choose Redistribution Path | `/sell/items/:id/path` | Built. ReSell only offered when the grade is resellable and not in review |
| 8 | Create Resale Listing | `/sell/items/:id/list` | Built. Quantity capped at what is still free |
| 9 | My Resale Listings | `/sell/listings` | Built. Edit, withdraw, mark sold |
| 10 | NGO Matching Results | `/donate/items/:id/matches` | Built. Reserves a quantity for one request |
| 11 | My Donation Tracking | `/donate/tracking` | Built. Reserved → delivered → received, or cancelled |
| 21 | Seller Enquiry Management | `/seller/enquiries` | Built. Accept or decline with a note |

Acceptance checklist:

- Create an item and upload the required photos: built (mock).
- Assessment shown from the backend response, not hard-coded: built. Mock mode returns a sample response from `MOCK_AI_OUTPUT` in the service, which the real AI output will replace.
- Permitted item published as a resale listing: built (mock rule in `canPublishResale`).
- Donor views eligible NGO requests and reserves quantity: built (mock).
- Seller responds to buyer enquiries: built (mock).
- Duplicate or conflicting commitments blocked: built. `committedQty` counts active listings, sold items and non-cancelled donations against the same item, and both the listing and the reservation check it.

Still open: the backend itself, real photo storage, the AI service connection, and the agreed grading rules in `src/config/grading.js` (placeholder thresholds).

## Person 3: NGO & Admin (status against the acceptance checklist)

Built in mock mode on the same store as Person 2 (`src/services/mockStore.js`), so a donor's reservation appears for the NGO and a receipt updates the donor's view. Live calls go to endpoints the backend does not yet provide. Routes are behind `RoleRoute` (`src/routes/RoleRoute.jsx`), which checks `user_metadata.role` (`ngo` or `admin`).

| # | Screen | Route | Status |
|---|---|---|---|
| 12 | NGO Dashboard | `/ngo/dashboard` | Built. Requests, pieces needed, reserved, accepted, fulfilment |
| 13 | Create Clothing Request | `/ngo/requests/new`, `/ngo/requests/:id/edit` | Built. Lines by type, size, condition, quantity. Save draft or publish |
| 14 | Manage NGO Requests | `/ngo/requests` | Built. Edit, pause, resume, close |
| 15 | Incoming Donations / Batch Review | `/ngo/donations` | Built. Reservations grouped by request |
| 16 | Delivery and Receipt Confirmation | `/ngo/donations/:donationId/receipt` | Built. Accepted and rejected recorded separately |
| 17 | NGO Verification | `/admin/verification` | Built. Verify or reject with a note; rejecting pauses open requests |
| 18 | Admin Dashboard / Reports | `/admin` | Built. Counts, fulfilment, moderation (suspend and restore a request) |
| — | Organisation details | `/ngo/profile` | Built. Supports the NGO profile backend task; not one of the seven screens |

Acceptance checklist:

- Unverified NGO can't publish: built. `saveRequest` and `setRequestStatus` reject publishing or opening unless verified, and the form disables the button.
- Verified NGO creates and manages requests: built.
- NGO sees incoming reservations and batches: built.
- Accepted and rejected recorded separately: built. Accepted plus rejected must equal the reserved quantity.
- Available quantity updates after reservations and receipts: built. `syncRequestTotals` recomputes remaining = needed − accepted − open reservations on every save, so rejected pieces return to the request.
- An NGO can't view or modify another NGO's records: built in mock mode (every NGO call is filtered to the current NGO, and misses return "not found"). Enforcing it live is the backend's job.

Donation statuses added: `partially_accepted`, `accepted` and `rejected` after a receipt. Request statuses: `draft`, `open`, `paused`, `closed`, plus a `suspended` flag set by the admin.

Still open: the backend and its permission checks, the tests for those, the live branches being exercised against a real API, and a browser click-through of the NGO and admin flows.

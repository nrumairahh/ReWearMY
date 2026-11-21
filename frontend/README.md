# ReWearMY: frontend (Person 1: User & Marketplace module)

React + Vite + Tailwind CSS v4 + React Router + Supabase (auth). Pages in this module:
Landing, Login/Register, Marketplace, Product Details, Buyer Enquiries, User Dashboard.

## Run it

```bash
npm install
cp .env.example .env      # Windows PowerShell: copy .env.example .env
npm run dev               # http://localhost:5173
```

Other scripts: `npm run build` (production build), `npm run lint`.

`VITE_USE_MOCK=true` (default) makes every page use sample data from `src/data/mock`, so the
app works without a backend. While Supabase keys are missing, the login page shows a
**"Continue as demo user"** button (dev server only, never in a production build) so you can
see the signed-in pages.

## Pages and routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing | public |
| `/login`, `/register` | Auth (one page, two modes) | public |
| `/marketplace` | Marketplace (search, filters, sort; filters live in the URL) | public |
| `/marketplace/:id` | Product details + enquiry | public (enquiring needs login) |
| `/dashboard` | User dashboard | login required |
| `/enquiries` | Buyer enquiries / reservations | login required |
| `/dev/design-system`, `/dev/account-layout` | Component preview | dev only, remove before the demo |

All routes live in `src/routes/AppRoutes.jsx`. Teammates add their routes there.

## Folder structure

```
src/
  components/
    ui/          Button, Card, Input, Select, Textarea, SearchBar, Badge, StatusBadge,
                 Container, Section, Drawer, EmptyState, FeatureTile, Avatar, LeafDecor
    layout/      Navbar, Footer, Sidebar, PublicLayout, AccountLayout, PageHeader, Logo
    product/     ProductCard, ProductGrid, FilterPanel, ProductGallery, EnquiryPanel,
                 AiConditionReport, ConditionBadge
    enquiry/     EnquiryCard
    dashboard/   EnquirySummary, RecentEnquiries
  pages/         one file per page
  services/      apiClient, listingService, enquiryService, authService (ALL backend calls)
  hooks/         useAuth, useListings, useListing, useEnquiries, useFavourites
  config/        navigation, status labels, condition labels, listing filter options
  data/mock/     sample listings and enquiries (used while VITE_USE_MOCK=true)
  styles/        index.css (design tokens: colours, radius, shadows)
```

## Design system

Tokens are in `src/styles/index.css` (`@theme`): `primary` forest green `#174C3A`, `sage`
`#E8F2EA`, `canvas` `#F8FAF7`, `ink` charcoal. Use them as Tailwind classes
(`bg-primary`, `text-ink-soft`, `rounded-card`). Import shared components from the folders'
index files:

```jsx
import { Button, Card, Input, StatusBadge } from '@/components/ui'
import { ProductGrid } from '@/components/product'
import { PageHeader } from '@/components/layout'
```

To change a status or condition label/colour, edit `src/config/status.js` or
`src/config/condition.js` only.

## Connecting the backend (for the backend developer)

Set `VITE_USE_MOCK=false` and `VITE_API_URL`. Every request goes through
`src/services/apiClient.js`, which adds `Authorization: Bearer <Supabase access token>`.
FastAPI should verify that JWT with the Supabase JWT secret. Endpoints the frontend expects
(**a proposal, confirm and adjust in the service files, not in the pages**):

| Call | Used by | Notes |
|---|---|---|
| `GET /listings` | Marketplace, Landing, Dashboard | Query: `search`, `category`, `size`, `condition` (comma-separated for several values), `min_price`, `max_price`, `sort` (`newest` / `price_asc` / `price_desc`), `limit`, `ids` (comma-separated) |
| `GET /listings/{id}` | Product details | `404` when missing |
| `GET /enquiries/me` | Enquiries, Dashboard, Product page | Current user's enquiries |
| `POST /enquiries` | Product page | Body `{ listing_id, message }`. Return the created enquiry. Reject when the listing isn't `available` or the user already has a `pending`/`accepted` enquiry for it |
| `PATCH /enquiries/{id}` | Enquiries | Body `{ status: "cancelled" }`. Only the buyer, only while `pending` |

Response shapes: see `src/data/mock/listings.js` and `src/data/mock/enquiries.js`.
Statuses: enquiry `pending | accepted | declined | cancelled`; listing
`available | reserved | sold`; condition `like_new | good | fair`.

### AI condition report

`listing.aiReport` is `null` until the CNN has analysed the item. When present, the product
page renders exactly what it receives and never invents results:

```json
{
  "status": "completed",
  "proposedGrade": "good",
  "defects": { "holes": 1, "spots": 2 },
  "annotatedImageUrl": "https://…",
  "generatedAt": "2026-11-21T08:00:00Z"
}
```

`status` can also be `pending` or `failed`. Keep `proposedGrade` values in step with
`src/config/condition.js`.

## Supabase

1. Create a project; copy the URL and anon key into `.env` (`VITE_SUPABASE_URL`,
   `VITE_SUPABASE_ANON_KEY`). Never commit `.env`.
2. Authentication → Providers: enable Email. Decide whether email confirmation is required
   (the register page handles both).
3. Listing photos go in Supabase Storage; put the public URLs in `images` / `imageUrl`.

## Scope notes

- No cart, checkout or payment. "Send enquiry / Reserve" only creates an enquiry; buyer and
  seller arrange the handover directly.
- Social login buttons are disabled placeholders until providers are set up in Supabase.
- Donation, NGO and admin pages belong to other modules. Their tiles show "Coming soon".
- The heart/"Save" feature stores saved item ids in the browser (`localStorage`) for now.

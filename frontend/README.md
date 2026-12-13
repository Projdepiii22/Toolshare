# ToolShare

ToolShare is a peer-to-peer neighborhood tool rental and equipment sharing front-end application where makers can discover tools, submit booking requests, manage owner listings, handle simulated checkout payments, and track rental notifications.

> **Connected front-end**: users, tools, bookings, payments and notifications come from the deployed ToolShare API (see *Backend integration* below). Only the session tokens are kept in browser storage.

## Tech Stack
- **Build & Tooling**: Vite 5, TypeScript 5
- **UI & Styling**: React 18, Tailwind CSS 3, Lucide React
- **Routing**: React Router DOM 6
- **State Management**: Zustand
- **Forms & Validation**: React Hook Form + Zod (`@hookform/resolvers`)

## Getting Started

Run commands from the project root (this folder):

```bash
npm install
npm run dev
```

Additional scripts:

```bash
npm run typecheck   # Run TypeScript check (tsc --noEmit)
npm run build       # Type-check and build production bundle into dist/
npm run preview     # Preview production build locally
```

## Demo Login

Register a new account on `/register`, then log in. Use two accounts to test the full booking flow (one requests, the other accepts).

## Pages & Routes

| Page | Route | Access | Description |
| :--- | :--- | :--- | :--- |
| Home | `/` | Public | Hero search, categories, featured tools, how ToolShare works, earnings CTA, testimonials |
| Explore Tools | `/tools` | Public | Filterable catalog (search, categories, location, distance, price, dates, condition) & pagination |
| Tool Details | `/tools/:id` | Public | Photo gallery, overview, specs, owner card, pickup vicinity, reviews, booking request card |
| Login | `/login` | Public | Split-card login form with validation & remember-me session persistence |
| Sign Up | `/register` | Public | Registration form with password strength meter |
| Forgot Password | `/forgot-password` | Public | Simulated password reset request flow |
| My Profile | `/profile` | Protected | Profile summary, avatar upload/resize, editable personal details |
| Notifications | `/notifications` | Protected | All / Unread / Read tabs, sorting, pagination, mark-as-read sync with Navbar bell |
| My Bookings | `/my-bookings` | Protected | Renter bookings filtered by status, cancel pending, Pay Now for accepted unpaid bookings |
| Checkout | `/checkout/:bookingId` | Protected | Booking summary & simulated payment for accepted unpaid bookings |
| Owner Dashboard | `/owner/dashboard` | Protected | Stats summary, incoming requests (Accept/Reject/Mark Completed), `#my-listings` section |
| Add Tool | `/owner/tools/new` | Protected | Create and publish a new tool listing with live card preview |
| Edit Tool | `/owner/tools/:id/edit` | Protected | Edit an existing tool owned by the logged-in user |

## Booking Flow

1. **Pending (`pending`, `unpaid`)**: A logged-in renter submits dates on `/tools/:id` ("Request to Book"). Self-booking and overlapping `accepted` dates are blocked.
2. **Accepted (`accepted`, `unpaid`)**: The tool owner clicks **Accept** in `/owner/dashboard`, triggering a `booking_accepted` notification with a **Complete Payment** action for the renter. (Or **Reject** -> `rejected`, or renter **Cancel** -> `cancelled` while pending.)
3. **Paid (`accepted`, `paid`)**: The renter opens `/checkout/:bookingId` from **Complete Payment** (Navbar bell, mobile menu, or `/notifications`) or **Pay Now** (`/my-bookings`) and completes the simulated payment, creating a `payment_success` notification.
4. **Completed (`completed`, `paid`)**: Once `status === 'accepted'` and `paymentStatus === 'paid'`, the owner can click **Mark as Completed** in `/owner/dashboard`.

## Folder Structure

```text
ToolShare/
  public/                 Static assets (brand logos, favicons, image asset folders)
  src/
    components/
      layout/             Shared layout chrome (Navbar, Footer)
      ui/                 Shared UI primitives (BrandLogo, Pagination, PlaceholderImage, ToastContainer, ToolCard)
    data/                 Seeded mock data (tools, users, notifications)
    pages/<PageName>/     Page entry, .data.ts, .types.ts, .schema.ts, local components/, index.ts
    routes/               router.tsx, ProtectedRoute.tsx
    store/                Zustand stores (*.store.ts)
    types/                Shared domain TypeScript interfaces
    utils/                Shared pure helpers (booking, cn, filterTools, notificationNavigation, user)
    App.tsx
    index.css
    main.tsx
    vite-env.d.ts
```

## Team
- **Ahmed** — Home, Explore Tools, Tool Details, Login, Sign Up, Forgot Password, My Profile, Notifications, Navbar/Footer, integration & cleanup
- **Mahmoud** — My Bookings, Checkout, Owner Dashboard, Add/Edit Tool

---

## Backend integration (ToolShare API)

The frontend is configured to use the deployed Express API by default:

```env
VITE_API_BASE_URL=https://toolshare-backend.vercel.app
```

Copy `.env.example` to `.env` for local development. To use a local backend instead, set `VITE_API_BASE_URL=http://localhost:5000` and restart Vite.

### Connected features

- Registration and login use the backend and store its JWT access/refresh tokens. Expired access tokens are refreshed through `/auth/refresh`; logout invalidates the refresh token.
- Tool browse/details, owner listings, create/edit, availability, and delete use `/tools`.
- Renter and owner bookings use `/bookings`; the server remains authoritative for booking rules and status transitions.
- Paymob checkout creates a payment intention through `/payments/booking/:bookingId` and redirects to the returned hosted checkout URL. Payment status is read from `/payments/mine`; the browser never marks a payment as paid itself.
- Reviews are retrieved from `/reviews/tool/:toolId` and can be submitted only against a completed booking.
- Notifications and owner dashboard statistics use `/notifications` and `/owner/dashboard`.

### Paymob configuration on the backend

Set these variables in the backend deployment (never in the frontend):

```env
PAYMOB_NOTIFICATION_URL=https://toolshare-backend.vercel.app/payments/webhook
PAYMOB_REDIRECTION_URL=https://YOUR-FRONTEND-DOMAIN/my-bookings
```

Use the Paymob **test-mode** credentials already configured on the backend. The notification URL is required by the backend payment service so the Paymob webhook can update MongoDB after a transaction. The redirection URL should be your deployed frontend URL; a local `localhost` URL cannot be reached by Paymob.

### Backend capabilities not currently available

The current backend exposes read-only `/auth/me`; it does not expose profile-update or password-reset endpoints. The frontend therefore does not pretend those actions succeeded. Profile edits and password recovery remain unavailable until the backend adds those endpoints. Tool pickup location and condition are also not part of the current Tool model, so those form values are not persisted. The API currently stores tool title, description, category, daily price, images, and active state.

### Run the frontend

```bash
npm install
cp .env.example .env
npm run dev
```

The frontend is a Vite SPA. Deploy it with Vercel using the project root, framework preset **Vite**, build command `npm run build`, and output directory `dist`. Add `VITE_API_BASE_URL` as a frontend environment variable.

See [`BACKEND_PATCHES.md`](./BACKEND_PATCHES.md) for two recommended backend follow-ups: include payment status in owner incoming-booking responses, and create a payment notification only after the verified Paymob webhook. Until the first patch is deployed, the owner dashboard cannot reliably show whether a renter has paid because `/payments/mine` is renter-scoped.

The home-page testimonials and earnings teaser remain sample presentation content; they are not calculated from live database records.

# ToolShare — Peer-to-Peer Tool Rental Platform

> A web platform where people lend and rent tools to their neighbors. Owners list tools they rarely use, renters browse, pick dates and send a booking request, and owners accept or reject it.

**DEPI Industry Project · React Front-End Development track · October–December 2026**

![ToolShare Roadmap](Documentation/ToolShare-Roadmap-Infographic.png)

## The Problem
Tools are expensive and used only occasionally, while many people own tools that sit idle. Finding a suitable tool nearby and coordinating a rental is inconvenient without an organized platform.

## The Solution
ToolShare lets owners publish listings and manage booking requests, and lets renters search, filter, request dates, pay for accepted bookings, and track their rental status.

## Features
- Register, log in and log out; edit your profile
- Browse, search, filter (category, price, location, condition) and paginate tools
- Tool details with gallery, specs, owner info, reviews and a booking card
- Booking requests by date range (no booking of your own tool, no overlap with an accepted booking)
- Owner dashboard: accept / reject requests, mark as completed, manage listings
- Add / edit tool listings with a live preview
- Notifications (bell, mobile menu and full page)
- Paymob (test mode) checkout for accepted bookings
- Booking commitment checkbox and a phone number requirement before requesting a booking

## Booking Flow
`pending` → owner accepts → `accepted` → renter pays → `paid` → owner marks `completed`

- The owner can also `rejected` a request; the renter can `cancelled` a booking only while it is pending.
- When a booking is accepted, the renter gets a notification with **Complete Payment**; the same action is available as **Pay Now** in My Bookings. Checkout opens only for an accepted, unpaid booking.

## Repository Structure
```
ToolShare/
├── README.md
├── ToolShare_Phases_1_to_3.pdf
├── ToolShare-Phase-4-Documentation.pdf
├── frontend/          React + TypeScript web app (see frontend/README.md and frontend/DESIGN.md)
└── Documentation/     API and payment documents and the roadmap infographic
```

## Documentation
| File | Content |
| :--- | :--- |
| [ToolShare_Phases_1_to_3.pdf](ToolShare_Phases_1_to_3.pdf) | Planning, literature review, requirements |
| [ToolShare-Phase-4-Documentation.pdf](ToolShare-Phase-4-Documentation.pdf) | System analysis & design (diagrams, ERD, UI/UX, API) |
| [ToolShare_API_Documentation.pdf](Documentation/ToolShare_API_Documentation.pdf) | Backend API reference |
| [ToolShare_Payment_System_Guide_AR.pdf](Documentation/ToolShare_Payment_System_Guide_AR.pdf) | Payment system guide (Arabic) |
| [ToolShare-Roadmap-Infographic.png](Documentation/ToolShare-Roadmap-Infographic.png) | One-slide project infographic |

## Tech Stack
**Front-end (this repo):** React 18, TypeScript, Vite, React Router 6, Tailwind CSS 3, Zustand, React Hook Form + Zod, Lucide icons.

**Back-end (separate repository):** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, deployed on Vercel with MongoDB Atlas; Paymob test-mode payments. Repository: https://github.com/mahmoud202202766-creator/toolshare-backend

**Design:** Figma.

## Run the Front-End Locally
Requires Node.js 18+.

```bash
cd frontend
npm install
cp .env.example .env   # optional, the default API URL is built in
npm run dev
```
Open the local URL shown in the terminal (usually http://localhost:5173).

Other scripts: `npm run build` (type-check + production build), `npm run preview`.

### Demo account
| Email | Password |
| :--- | :--- |
| `demo@toolshare.test` | `Password123` |

Accounts live on the deployed back-end, so register a new account at `/register` (the old demo account does not exist). Many pages (My Bookings, Owner Dashboard, Add Tool, Profile, Notifications, Checkout) require login. To try the full booking flow, register a second account at `/register`: one account requests a booking, the other accepts it.

> **Current status:** the front-end is connected to the deployed back-end API (`VITE_API_BASE_URL`, default `https://toolshare-backend.vercel.app`). While fewer than 8 real tools exist, a few clearly marked **Sample** listings are shown for demonstration; they cannot be booked (see `frontend/src/data/sampleTools.ts`).

## Team
| Member | Role |
| :--- | :--- |
| Dareen Ahmed | UI/UX design (Figma) |
| Ahmed Maged | Team leader, front-end architecture and integration |
| Mahmoud Sobhy | Front-end |
| Menna Elsosy | Authentication and booking flow |
| Mahmoud Elsayed | Back-end, database and API |

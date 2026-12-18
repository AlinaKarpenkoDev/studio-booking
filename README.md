# StudioBook — Photo & Video Studio Booking Platform

Full-stack studio reservation platform built with **Next.js 16 (App Router)**, **TypeScript**, **Prisma ORM v7**, **PostgreSQL (Neon)**, **Auth.js v5**, and **Zustand**.

**Live Demo:** [studio-booking-alpha-gilt.vercel.app](https://studio-booking-alpha-gilt.vercel.app)

---

## Key Features & Engineering Decisions

- **Double-Booking Prevention (Race Condition Protection):** Reservations are executed inside atomic `prisma.$transaction` blocks with time-overlap validation ($\text{Start}_A < \text{End}_B \land \text{End}_A > \text{Start}_B$) and composite DB indexing (`@@index([studioId, startTime])`).
- **Server-First Architecture (RSC + Server Actions):** Studio catalog, details, e-ticket, and personal dashboard fetch directly from PostgreSQL on the server with granular `select` queries to avoid leaking other users' PII, paired with `loading.tsx` skeletons and `error.tsx` boundaries.
- **Authentication & Route Protection:** Credentials-based auth powered by Auth.js v5 (JWT strategy in `HttpOnly` cookies, `bcryptjs` password hashing with 10 salt rounds) and Next.js 16 `proxy.ts` for pre-render route guards (`/login`, `/register`, `/my-bookings`).
- **Interactive Booking Wizard:** 3-step animated booking flow (`Framer Motion`) backed by a persistent `Zustand` store (`localStorage`) with automatic state resets when switching studios or dates, plus client and server-side blocking of booked and past time slots.
- **Automated Testing Suite:** Unit and mocked component tests with **Vitest + React Testing Library** (11 tests) and End-to-End tests with **Playwright** (3 tests covering booking flow, route protection, and auth validation).

---

## Tech Stack

| Layer                 | Technologies                                                                          |
| :-------------------- | :------------------------------------------------------------------------------------ |
| **Framework & UI**    | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Sonner |
| **Database & ORM**    | PostgreSQL (Neon), Prisma ORM v7 (`@prisma/adapter-pg`)                               |
| **Auth & Validation** | Auth.js v5 (`next-auth`), `bcryptjs`, Zod                                             |
| **State Management**  | Zustand (`persist` middleware), `date-fns`                                            |
| **Testing**           | Vitest, React Testing Library, Playwright                                             |

---

## Local Setup

1. **Clone the repository and install dependencies:**
   ```bash
   git clone [https://github.com/AlinaKarpenkoDev/studio-booking.git](https://github.com/AlinaKarpenkoDev/studio-booking.git)
   cd studio-booking
   npm install
   ```

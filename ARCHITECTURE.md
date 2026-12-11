# NUTRIVA - Technical Architecture & Implementation Plan

## 1. Project Overview
NUTRIVA is a premium wellness and supplement e-commerce platform designed with a cinematic, editorial aesthetic.

## 2. Tech Stack
### Frontend
- **Framework:** Next.js 13+ (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **State Management:** Zustand (Global UI), TanStack Query (Server State)
- **Animations:** Framer Motion
- **Form Handling:** React Hook Form + Zod

### Backend
- **Runtime:** Node.js + Express.js
- **Language:** TypeScript
- **Database:** MongoDB + Mongoose
- **Security:** JWT, Argon2/bcrypt, Helmet, Rate Limiting

## 3. Database Schema (Mongoose)
- **Users:** Authentication, Roles (Customer/Admin), Profile.
- **Products:** Cinematic metadata, inventory, pricing, ingredients.
- **Categories:** Logical grouping for navigation.
- **Orders:** Transactional history, status tracking, price snapshots.
- **Reviews:** Verified customer feedback.
- **Ingredients:** Details for the educational "Ingredients" section.

## 4. API Structure
Versioned at `/api/v1/`.
- `/auth`: Register, Login, Refresh, Password Reset.
- `/products`: Search, Filter, Details.
- `/cart`: Persistence & sync.
- `/orders`: Checkout, History, Admin management.
- `/admin`: Dashboard analytics & CRUD operations.

## 5. Implementation Roadmap
### Phase 1: Foundation
- Project structure, TypeScript config, Tailwind setup.
- Shared UI components (Button, Container, Input).

### Phase 2: Homepage & UI
- Premium Hero section with floating assets.
- Editorial product cards and story sections.

### Phase 3: Backend & Auth
- Database connection.
- Auth modules (JWT/Refresh tokens).

### Phase 4: Core E-commerce
- Product API, Cart logic, Checkout flow.

### Phase 5: Admin & Polish
- Analytics dashboard.
- Performance optimization & Testing.

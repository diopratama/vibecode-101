# PRD: [Project / Feature Name]

> **Status**: Draft | In Progress | Approved  
> **Last Updated**: YYYY-MM-DD

---

## 1. Problem & Goal
- **Problem Statement**: [Briefly describe the user problem]
- **Primary Goal**: [What outcome we want to achieve]
- **Success Metrics**: [How we know this feature succeeds]

## 2. Target Users & Core User Flow
- **Target Users**: [e.g., Store Admin, Registered Member]
- **Core Flow**:
  1. User opens [page/feature]...
  2. User enters / performs...
  3. System validates and saves...
  4. User sees the result...

## 3. Tech Stack & Constraints
- **Language & Framework**: [e.g., TypeScript, Next.js 15, Tailwind CSS]
- **Database & ORM**: [e.g., PostgreSQL + Prisma]
- **Auth**: [e.g., BetterAuth / NextAuth / Supabase Auth]
- **Constraints**:
  - Use only libraries already in `package.json` unless explicitly approved.
  - [Add other constraints, e.g., must run without extra paid services]

## 4. Data Model (Summary)
- `User`: `id`, `email`, `role`, `createdAt`
- `[Entity]`: `id`, `userId`, `title`, `status`, `createdAt`

## 5. Functional Requirements (MVP)
- [ ] **[FR-1] Feature Name**: Short description + *Acceptance Criteria* (e.g., invalid input returns 400).
- [ ] **[FR-2] Feature Name**: Short description + *Acceptance Criteria*.

## 6. Non-Goals (Out of Scope)
Items **NOT** being built in this phase:
- [ ] No payment / billing integration yet.
- [ ] No multi-language (i18n) support yet.

## 7. Security & Edge Cases
- All endpoints except `/auth/*` and `/health` require a valid authenticated session.
- Every read/write operation must verify resource ownership (`userId === session.user.id`).
- All user input must be validated against a strict schema (e.g., Zod/Pydantic) before processing.

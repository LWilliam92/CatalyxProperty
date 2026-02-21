# Catalyx Property System (Next.js 14 + Supabase Auth)

## 1) Create Supabase project

- **Create project** in https://supabase.com
- **Save credentials**:
  - Project URL: `https://xxxx.supabase.co`
  - Anon key: found in **Project Settings → API**

## 2) Enable Email/Password auth

- Go to **Authentication → Providers → Email**
- Ensure **Email** provider is enabled
- (Recommended for dev) Turn OFF email confirmations, or keep it on if you want real email flows.

## 3) Create a test user

- Go to **Authentication → Users**
- Click **Add user**
- Set email + password

## 4) Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 5) Install + run locally

```bash
npm install
npm run dev
```

App routes:

- `/login` (public)
- `/dashboard` (protected)

## Notes

- Route protection is enforced on the server (`/dashboard` redirects to `/login` if not authenticated).
- `/login` redirects to `/dashboard` if already authenticated.
- `middleware.ts` keeps Supabase session cookies refreshed for SSR.

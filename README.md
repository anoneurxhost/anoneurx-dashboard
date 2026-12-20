# Anoneurx Dashboards

Every signed-in area of Anoneurx, as its own app for **dashboard.anoneurx.com**:
staff consoles, role dashboards and the participant portal.

## Run

```bash
npm install
npm run dev        # http://localhost:5175
npm run typecheck
npm run build      # output in dist/
```

Copy `.env.example` to `.env.local` to change the backend addresses.

## Addresses

| Path | What |
| --- | --- |
| `/auth` | Sign in, sign up, reset password |
| `/` | Sends you to the dashboard for your role |
| `/ceo`, `/hr`, `/hod` | Staff consoles, one role each (`StaffRoleGuard`) |
| `/employee`, `/faculty`, `/client`, `/auditor`, `/finance`, `/content-manager`, ... | Role dashboards |
| `/portal` | Students, interns and hackathon participants |
| `/dashboard/*` | Old website addresses, redirected to the new ones |

Links to public pages such as `/terms` and `/contact` go to the website (`MAIN_SITE_PATHS` in `src/App.tsx`).

## Security

The role checks here only decide which screens to show. They run in the browser, so they
do not protect data: the API must check the signed-in user's role on every request.
The demo logins in `src/pages/auth/demoAccounts.ts` work only under `npm run dev`, with the
password you set as `VITE_DEMO_PASSWORD` in `.env.local`. They are left out of builds, so the published app needs the real API for anyone to sign in.

## Deploy

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`.
It needs a GitHub repository with Pages set to "GitHub Actions", and a DNS `CNAME` record
named `dashboard` pointing to `anoneurxhost.github.io`.

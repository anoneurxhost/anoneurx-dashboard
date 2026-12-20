# Anoneurx Dashboards

Every signed-in area of Anoneurx, as its own app for **dashboards.anoneurx.com**:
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

## Demo and real data

Without `VITE_API_URL` the app is a demo: visitors pick a role with no password, and
`src/demo/server.ts` answers API calls in the browser from sample data. Changes are saved in
that browser only. Set `VITE_API_URL` at build time to use the real API and the normal sign-in.

Buttons that still need a backend call `notReady("...")`. Search for it to find what is left.

## Security

The role checks here only decide which screens to show. They run in the browser, so they
do not protect data: the API must check the signed-in user's role on every request.
Never put real personal data in `src/`, because everything there is public.

## Deploy

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`.
It needs a GitHub repository with Pages set to "GitHub Actions", and a DNS `CNAME` record
named `dashboards` pointing to `anoneurxhost.github.io`.

# Mark Exhaust Systems

A responsive React + Vite manufacturing dashboard styled with MUI. The dashboard currently uses static demonstration data and includes animated charts, a collapsible sidebar, a demo login, and coming-soon views for unfinished modules.

## Run locally

### Requirements

- Node.js 20.19 or newer in the 20.x line, or 22.12 or newer (required by Vite 8).
- npm 10 or newer. npm 11 is also supported.

Check the installed versions before setup:

```sh
node --version
npm --version
```

### Setup

From the project directory, install the locked dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite in your browser. To set up a fresh local copy, clone the repository first and change into its directory:

```sh
git clone <repository-url>
cd mark-exhaust-systems-dashboard
npm ci
npm run dev
```

Useful scripts:

- `npm run build` creates the production bundle.
- `npm run build:staging` creates the staging bundle.
- `npm run lint` runs Oxlint.
- `npm run preview` serves the production bundle locally.

## Deployment environments

Vite loads `.env.development` for local development, `.env.staging` with
`npm run build:staging`, and `.env.production` with `npm run build`. These files
set the asset base path; keep secrets out of them because `VITE_` variables are
included in client-side bundles.

The staging and production builds use `/Mark-Exhaust-Systems/`, the project
site path for GitHub Pages. Configure GitHub Pages to deploy the `dist` output
from a GitHub Actions workflow. The app uses in-memory navigation rather than
URL routes, so it does not need `HashRouter` or a Pages fallback for deep links.

## Demo login

- Username: `admin`
- Password: `mark@123`

This is a client-side demonstration check, not production authentication. Replace it with a server-side authentication flow before exposing the application to real users.

## Project map

```text
src/
  assets/          Brand assets used by the app
  data/            Static dashboard fixtures
  services/api/    API clients for dashboard data
  features/
    auth/          Login experience
    comingSoon/    Shared placeholder page for unfinished modules
    dashboard/     Shared cards, tables, and charts
      dashboard/   Dashboard tab page
      live-data/   Live machine readings and shift production log
      production/  Production tab page
      machine-status/ Machine status tab page
      quality/     Quality tab page
      maintenance/ Maintenance tab page
    layout/        Header, sidebar, and navigation shell
  theme/           Central MUI palette and component defaults
  App.jsx          Authentication and active-page coordinator
  App.css          Responsive dashboard and transition styles
  index.css        Browser-level resets
```

## Live machine data API

The Live Data tab loads machine readings from
`{VITE_API_BASE_URL}/dashboard/search/{machineId}` using
`src/services/api/liveDataApi.js`. Local development is configured for
`http://localhost:8080/mark-exhaust/api/v1` and machine `Cell-03` in
`.env.development`. Set `VITE_API_BASE_URL` and `VITE_DASHBOARD_MACHINE_ID` to
the appropriate values when building for another environment. Live data
refreshes every 10 seconds. Current and Voltage display as zero when the API
does not provide those fields.

Keep credentials, authorization tokens, and access checks on the server; do
not treat the demo login as a security boundary.

The local logo is `src/assets/mark-exhaust-logo.svg`; replace that asset with the approved company logo file when available.

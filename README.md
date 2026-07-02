# SpecPilot

Generate a Product Requirements Document (PRD), a Technical Requirements Specification (TRS),
and UX Design Mockups from a short product description. Built with a React + Vite dark-mode
front-end and a stateless Express back-end. Generation is deterministic and runs offline.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Install

```pwsh
npm install
```

## Develop

Run the API and the front-end in two terminals:

```pwsh
npm run dev:server   # Express API on http://localhost:3000
npm run dev          # Vite dev server (proxies /api to the server)
```

## Test

```pwsh
npm test        # run the suite
npm run test:ci # run the suite with coverage
```

## Build and deploy

```pwsh
npm run build                 # build static front-end assets into dist/
docker build -t specpilot .   # package the container image
sh deploy/smoke.sh http://localhost:3000   # post-deploy smoke check
```

## Project layout

- `shared/` — request/response contract, validation, and filename logic (pure core).
- `server/` — deterministic generators, generation and export services, and the HTTP API.
- `web/` — React dark-mode UI: input form, segmented output view, and export controls.
- `tests/` — unit, component, contract, integration, and acceptance tests.

See [docs/user-guide.md](docs/user-guide.md) for how to use the app, and
[Spec.md](Spec.md), [design.md](design.md), and [plan.md](plan.md) for the specification,
design, and work plan.

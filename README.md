# Cynbit Blueprint 2.0

An independent technical-assessment prototype that evolves a standard project inquiry into a guided discovery journey, deterministic service recommendation, preliminary technical blueprint, and structured lead record.

> This is not an official Cynbit product or production integration. It never sends inquiries to Cynbit’s systems.

**Live prototype:** https://cynbit-blueprint-aftf.vercel.app/  
**Backend health:** https://cynbit-blueprint-sepia.vercel.app/api/health

## Why this improvement

On 7 December 2026, the public Cynbit contact page’s “The Blueprint” form visibly collected full name, email, optional company, optional industry, and a message. Cynbit’s public service pages describe a broad offer across AI automation, software development, cloud infrastructure, legacy migration, and technical SEO/growth. This prototype addresses the gap between a broad service menu and an unstructured first inquiry.

## Highlights

- Six-step, mobile-responsive project discovery wizard
- Contextual requirement questions derived from selected objectives
- Explainable deterministic weighted recommendation engine — no external AI API
- Preliminary blueprint with ranked services, technology signals, phases, complexity, dependencies and published case-study matches
- Local progress recovery that deliberately excludes contact details
- Server-validated inquiry submission, MongoDB persistence, SHA-256 duplicate prevention and reference IDs
- PDF blueprint download and protected JWT administrator listing, search, filtering, inquiry details, and status updates
- Express protections: Helmet, rate limiting, environment CORS, Zod validation and bcrypt setup

## Architecture

```text
React / Vite → Express REST API → Services (rules, complexity, blueprint) → MongoDB Atlas
                       ↓
                 Zod · Helmet · Rate limits · JWT
```

The application uses MVC in `backend/src`: routes delegate to controllers; controllers use isolated services; models own persistence; validators and middlewares protect API boundaries.

## Run locally

Prerequisites: Node 22+ and a MongoDB Atlas database for inquiry persistence.

```bash
npm run install:all
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
npm --prefix backend run seed:admin
npm --prefix backend run dev
npm --prefix frontend run dev
```

Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CLIENT_ORIGIN` in `backend/.env`. Set `VITE_API_URL` in `frontend/.env` to the local API URL (default is `http://localhost:5000/api`).

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/services` | Published service catalogue used by the prototype |
| GET | `/api/case-studies` | Published case-study metadata used for matching |
| POST | `/api/blueprints/generate` | Validated deterministic blueprint generation |
| POST | `/api/inquiries` | Persist an inquiry and server-generated blueprint |
| POST | `/api/auth/login` | Admin JWT login |
| GET | `/api/admin/inquiries` | Protected paginated inquiries |
| GET | `/api/admin/inquiries/:id` | Protected inquiry detail |
| PATCH | `/api/admin/inquiries/:id/status` | Protected status update |

## Quality checks

```bash
npm test
npm --prefix frontend run lint
npm --prefix backend run lint
npm run build
```

## Screenshots

### Home

![Blueprint home page](docs/screenshots/home.png)

### Guided discovery

![Business context step of the discovery wizard](docs/screenshots/discovery.png)

### Inquiry confirmation

![Confirmation after a test inquiry](docs/screenshots/confirmation.png)

## Deployment

The live prototype deploys the Express API and Vite frontend as separate Vercel projects rooted at `backend/` and `frontend/`. Set `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` on the API, and `VITE_API_URL` (including `/api`) on the frontend. `backend/app.js` establishes a shared database connection for serverless requests. Redeploy after environment changes. `render.yaml` remains an alternative Node hosting configuration. Credentials are never included in this repository.

## Limitations

- Recommendation rules are transparent prototype heuristics, not professional consulting advice or an official quotation.
- Automated coverage does not yet include database integration, mobile browser tests, or full accessibility audits.
- Rate limiting uses per-process memory; it is not shared across serverless instances.
- Atlas currently allows connections from all IP addresses for the assessment; strong credentials remain essential, and a restricted network is preferable for production.
- No analytics, email notifications, document uploads, or production Cynbit system integration are included.

See [the technical report](docs/TECHNICAL_REPORT.md) for evidence, architecture, validation and deployment steps.


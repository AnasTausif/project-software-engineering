# FacilityFlow

FacilityFlow is a security-conscious facility issue and maintenance-management prototype. Staff report building problems (leaks, HVAC faults, broken lights, safety hazards), managers triage and assign them, and technicians work them through to resolution, with SLA tracking, an audit trail and analytics along the way.

The React operations workspace runs on synthetic data; the accompanying Express/MongoDB API implements the authentication, request-lifecycle, audit and analytics boundaries.

## Features

- Role-based workspace for **Reporters**, **Technicians**, **Managers** and **Admins**
- Full maintenance-request lifecycle: Draft → Submitted → Triaged → Assigned → In Progress → On Hold / Awaiting Parts → Resolved → Closed, with controlled reopening
- Server-calculated SLA state based on priority targets
- Audit log kept separate from comments and notifications
- Analytics endpoints for operational dashboards
- Security controls: bcrypt password hashing, short-lived JWTs, server-side role and ownership checks, Zod validation, Helmet headers, CORS, login rate limiting (see [docs/SECURITY.md](docs/SECURITY.md))

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Next.js-style app router (vinext / Vite), TypeScript, Tailwind CSS, shadcn/ui components |
| Backend | Node.js, Express 5, TypeScript, Zod |
| Database | MongoDB with Mongoose |
| Auth | JWT bearer tokens, bcrypt |

## Project structure

```
app/            React UI (pages, layout, global styles)
components/ui/  Reusable UI components
hooks/, lib/    Shared hooks and utilities
server/src/     Express API: config, middleware, models, routes, services, seed script
docs/           Requirements, architecture, API, security notes and UML diagrams (PlantUML)
public/         Static assets
```

## Getting started

Requirements: Node.js 22.13+ and a local MongoDB instance.

```bash
npm install
cp .env.example .env        # then set a long random JWT_SECRET
npm run seed                # populate deterministic demo records
npm run dev                 # client on http://localhost:3000
npm run dev:api             # API on http://localhost:5000 (in another terminal)
```

### Demo accounts

Development/demo only. All seeded accounts use the password `Demo123!`:

- `reporter@facilityflow.demo`
- `technician@facilityflow.demo`
- `manager@facilityflow.demo`
- `admin@facilityflow.demo`

## Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [API reference](docs/API.md)
- [Security](docs/SECURITY.md)
- [UML diagrams](docs/diagrams/) (use case, class, sequence, state machine, package, component, deployment and object design)

Architecture in one line: `React/Vite UI → Express API → services (SLA, transitions, notifications, audit) → Mongoose models → MongoDB`.

## Prototype limitations

Work orders, assets, notifications, CSV export, uploads and admin user management are represented in the UI but do not yet have full server persistence; the API currently focuses on the request workflow. External email/SMS, refresh-token rotation, object-storage uploads, real-time events, preventive maintenance, external identity providers and offline support are out of scope.

## Author

**Anas Tausif Ahmad** ([@AnasTausif](https://github.com/AnasTausif))

## License

Released under the [MIT License](LICENSE).

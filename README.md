# FinFlow

FinFlow is a business banking operations dashboard for small companies. It helps teams manage accounts, transactions, invoices, approval workflows, and audit history from one secure web application.

## Highlights

- Secure authentication with JWT
- Role based access for owner, finance manager, and viewer
- Business account overview
- Transaction search, filters, and categorisation
- Invoice creation and status tracking
- Payment approval workflow for high value payments
- Immutable audit log for sensitive activity
- Admin dashboard with operational metrics
- CSV export for transactions
- Docker Compose setup with PostgreSQL
- Backend and frontend tests
- API documentation and architecture notes

## Tech stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Vitest

### Backend

- Node.js
- Express
- TypeScript
- PostgreSQL
- JWT
- Bcrypt
- Zod
- Jest
- Supertest

## Project structure

```text
finflow/
  client/                 React frontend
  server/                 Express API
  docs/                   Architecture, API, database, deployment notes
  docker-compose.yml      Local PostgreSQL and app services
  README.md
```

## Quick start

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/finflow.git
cd finflow
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Create environment files

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 4. Start PostgreSQL

```bash
docker compose up postgres -d
```

### 5. Run database setup

```bash
npm run db:setup --prefix server
npm run db:seed --prefix server
```

### 6. Start the app

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5050

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Owner | owner@finflow.local | Password123! |
| Finance Manager | manager@finflow.local | Password123! |
| Viewer | viewer@finflow.local | Password123! |

## Core workflows

### Account monitoring

Users can view business account balances, latest transactions, and account activity.

### Invoice tracking

Finance users can create invoices, update payment status, and review overdue invoices.

### Payment approvals

High value payments can be submitted for approval. Owners and finance managers can approve or reject requests depending on permissions.

### Audit trail

Every sensitive event is written to the audit log, including login, invoice creation, transaction export, payment approval, and payment rejection.

## Scripts

```bash
npm run dev
npm run build
npm run test
npm run lint
npm run db:setup --prefix server
npm run db:seed --prefix server
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API documentation](docs/API.md)
- [Database schema](docs/DATABASE.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Testing guide](docs/TESTING.md)
- [Project delivery checklist](docs/DELIVERABLES.md)

## License

MIT

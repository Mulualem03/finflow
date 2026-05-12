# Architecture

FinFlow is a full stack business banking operations dashboard. The system is split into a React frontend, an Express API, and a PostgreSQL database.

## Application layers

## Frontend

The frontend is a Vite React application. It handles routing, authentication state, dashboard views, forms, and API calls.

Main pages:

- Dashboard
- Transactions
- Invoices
- Payment approvals
- Audit log
- Login

## Backend

The backend is an Express TypeScript API. It handles authentication, role checks, validation, business logic, and database queries.

Main modules:

- Auth controller
- Dashboard controller
- Transaction controller
- Invoice controller
- Approval controller
- Audit controller
- Auth middleware
- Audit service

## Database

PostgreSQL stores businesses, users, accounts, transactions, invoices, approvals, and audit logs.

## Security model

- Passwords are hashed with bcrypt
- JWT is required for protected routes
- Users are scoped to a business ID
- Sensitive actions are written to the audit log
- Role checks protect high impact actions

## Roles

| Role | Permissions |
| --- | --- |
| Owner | Full access including audit log |
| Finance Manager | Manage invoices, approvals, and exports |
| Viewer | Read operational data only |

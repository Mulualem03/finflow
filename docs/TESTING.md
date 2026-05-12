# Testing Guide

## Backend tests

Run:

```bash
npm run test --prefix server
```

Current coverage includes:

- Health route
- Permission model

Recommended next tests:

- Register business
- Login
- Protected routes reject missing tokens
- Viewer cannot approve payments
- Owner can read audit logs
- Transactions are scoped by business

## Frontend tests

Run:

```bash
npm run test --prefix client
```

Current coverage includes:

- Status pill rendering

Recommended next tests:

- Login form behaviour
- Dashboard loading state
- Invoice creation form
- Approval decision buttons

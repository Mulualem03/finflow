# API Documentation

Base URL: `/api`

## Auth

### POST `/auth/register`

Creates a business and the first owner user.

Body:

```json
{
  "businessName": "Northstar Trading Ltd",
  "name": "Amina Owner",
  "email": "owner@example.com",
  "password": "Password123!"
}
```

### POST `/auth/login`

Returns a JWT and user profile.

Body:

```json
{
  "email": "owner@finflow.local",
  "password": "Password123!"
}
```

### GET `/auth/me`

Returns the current user.

## Dashboard

### GET `/dashboard`

Returns balance summary, invoice stats, approval stats, and recent transactions.

## Accounts

### GET `/accounts`

Returns all accounts for the current business.

## Transactions

### GET `/transactions`

Query parameters:

- `q`
- `type`
- `category`
- `from`
- `to`

### GET `/transactions/export`

Exports transaction data as CSV. Requires owner or finance manager.

## Invoices

### GET `/invoices`

Returns invoices for the current business.

### POST `/invoices`

Requires owner or finance manager.

Body:

```json
{
  "clientName": "Ember Labs",
  "clientEmail": "finance@emberlabs.test",
  "amount": 6400,
  "dueDate": "2026-06-01",
  "notes": "Quarterly services"
}
```

### PATCH `/invoices/:id/status`

Requires owner or finance manager.

Body:

```json
{
  "status": "paid"
}
```

## Approvals

### GET `/approvals`

Returns payment approval requests.

### POST `/approvals`

Requires owner or finance manager.

Body:

```json
{
  "payeeName": "Atlas Equipment",
  "amount": 9500,
  "reason": "Warehouse scanner devices"
}
```

### PATCH `/approvals/:id/decision`

Requires owner or finance manager.

Body:

```json
{
  "status": "approved",
  "note": "Approved from dashboard"
}
```

## Audit logs

### GET `/audit-logs`

Owner only. Returns the latest audit records.

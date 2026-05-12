# Database Schema

FinFlow uses PostgreSQL.

## Tables

## businesses

Stores company records.

## users

Stores users scoped to a business.

Important fields:

- `business_id`
- `email`
- `password_hash`
- `role`

## accounts

Stores business bank account records.

## transactions

Stores money movement for business accounts.

## invoices

Stores receivables and status tracking.

Statuses:

- draft
- sent
- paid
- overdue
- cancelled

## approvals

Stores payment approval requests.

Statuses:

- pending
- approved
- rejected

## audit_logs

Stores sensitive activity history.

## Indexes

Indexes are included for business scoped queries, transaction date sorting, invoice status, approval status, and audit log timeline.

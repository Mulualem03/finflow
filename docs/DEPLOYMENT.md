# Deployment Guide

## Recommended production setup

- Frontend: Vercel, Netlify, or Azure Static Web Apps
- Backend: Render, Railway, Fly.io, or Azure App Service
- Database: Managed PostgreSQL

## Required backend environment variables

```bash
NODE_ENV=production
PORT=5050
CLIENT_URL=https://your-frontend-url.com
DATABASE_URL=postgres://user:password@host:5432/database
JWT_SECRET=use_a_long_random_secret
JWT_EXPIRES_IN=1d
```

## Required frontend environment variables

```bash
VITE_API_URL=https://your-api-url.com/api
```

## Deployment steps

1. Create a managed PostgreSQL database.
2. Add backend environment variables.
3. Deploy the backend service.
4. Run database setup.
5. Run seed data only for demo environments.
6. Add frontend environment variables.
7. Deploy the frontend.
8. Test login, dashboard, invoices, approvals, CSV export, and audit log.

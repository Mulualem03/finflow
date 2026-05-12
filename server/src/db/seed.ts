import { pool, query } from '../config/db.js';
import { hashPassword } from '../utils/auth.js';

async function main() {
  await query('delete from audit_logs');
  await query('delete from approvals');
  await query('delete from invoices');
  await query('delete from transactions');
  await query('delete from accounts');
  await query('delete from users');
  await query('delete from businesses');

  const business = await query<{ id: string }>(
    `insert into businesses (name) values ('Northstar Trading Ltd') returning id`
  );
  const businessId = business.rows[0].id;
  const passwordHash = await hashPassword('Password123!');

  const users = await Promise.all([
    query<{ id: string }>(
      `insert into users (business_id, name, email, password_hash, role)
       values ($1, 'Amina Owner', 'owner@finflow.local', $2, 'owner') returning id`,
      [businessId, passwordHash]
    ),
    query<{ id: string }>(
      `insert into users (business_id, name, email, password_hash, role)
       values ($1, 'Marcus Manager', 'manager@finflow.local', $2, 'finance_manager') returning id`,
      [businessId, passwordHash]
    ),
    query<{ id: string }>(
      `insert into users (business_id, name, email, password_hash, role)
       values ($1, 'Vera Viewer', 'viewer@finflow.local', $2, 'viewer') returning id`,
      [businessId, passwordHash]
    )
  ]);

  const account = await query<{ id: string }>(
    `insert into accounts (business_id, name, account_number, currency, balance)
     values ($1, 'Operating Account', 'FF-100245', 'GBP', 78250.55) returning id`,
    [businessId]
  );
  const savings = await query<{ id: string }>(
    `insert into accounts (business_id, name, account_number, currency, balance)
     values ($1, 'Tax Reserve', 'FF-100246', 'GBP', 22600.00) returning id`,
    [businessId]
  );

  const accountId = account.rows[0].id;
  await query(
    `insert into transactions (business_id, account_id, type, category, description, amount, occurred_at) values
     ($1, $2, 'credit', 'Sales', 'Retail partner settlement', 12800.00, now() - interval '1 day'),
     ($1, $2, 'debit', 'Payroll', 'Monthly payroll run', 18400.00, now() - interval '2 days'),
     ($1, $2, 'debit', 'Software', 'Cloud hosting invoice', 920.45, now() - interval '3 days'),
     ($1, $2, 'credit', 'Invoice', 'Invoice payment from Ember Labs', 6400.00, now() - interval '5 days'),
     ($1, $3, 'credit', 'Transfer', 'Tax reserve transfer', 5000.00, now() - interval '7 days')`,
    [businessId, accountId, savings.rows[0].id]
  );

  await query(
    `insert into invoices (business_id, client_name, client_email, amount, status, due_date, notes) values
     ($1, 'Ember Labs', 'finance@emberlabs.test', 6400.00, 'paid', current_date - interval '4 days', 'Paid by bank transfer'),
     ($1, 'Willow Foods', 'accounts@willowfoods.test', 3100.00, 'sent', current_date + interval '12 days', 'Quarterly support'),
     ($1, 'Harbour Studio', 'hello@harbourstudio.test', 1750.00, 'overdue', current_date - interval '8 days', 'Website maintenance')`,
    [businessId]
  );

  await query(
    `insert into approvals (business_id, requested_by, payee_name, amount, reason, status) values
     ($1, $2, 'Atlas Equipment', 9500.00, 'Replacement warehouse scanner devices', 'pending'),
     ($1, $2, 'BluePeak Consulting', 4200.00, 'Compliance review engagement', 'approved')`,
    [businessId, users[1].rows[0].id]
  );

  await query(
    `insert into audit_logs (business_id, user_id, action, entity_type, details) values
     ($1, $2, 'SEED_DATA_CREATED', 'system', '{"source":"seed"}'::jsonb)`,
    [businessId, users[0].rows[0].id]
  );

  await pool.end();
  console.log('Seed data inserted');
}

main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});

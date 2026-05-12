import type { Request, Response } from 'express';
import { z } from 'zod';
import { query } from '../config/db.js';
import { writeAuditLog } from '../services/auditService.js';

const filterSchema = z.object({
  q: z.string().optional(),
  type: z.enum(['credit', 'debit']).optional(),
  category: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional()
});

function escapeLike(value: string) {
  return value.replace(/[\\%_]/g, '\\$&');
}

export async function listTransactions(req: Request, res: Response) {
  const filters = filterSchema.parse(req.query);
  const values: unknown[] = [req.user!.businessId];
  const where = ['t.business_id = $1'];

  if (filters.q) {
    values.push(`%${escapeLike(filters.q)}%`);
    where.push(`(t.description ilike $${values.length} or t.category ilike $${values.length})`);
  }
  if (filters.type) {
    values.push(filters.type);
    where.push(`t.type = $${values.length}`);
  }
  if (filters.category) {
    values.push(filters.category);
    where.push(`t.category = $${values.length}`);
  }
  if (filters.from) {
    values.push(filters.from);
    where.push(`t.occurred_at >= $${values.length}`);
  }
  if (filters.to) {
    values.push(filters.to);
    where.push(`t.occurred_at <= $${values.length}`);
  }

  const result = await query(
    `select t.id, t.type, t.category, t.description, t.amount, t.occurred_at,
            a.name as account_name, a.account_number
     from transactions t
     join accounts a on a.id = t.account_id
     where ${where.join(' and ')}
     order by t.occurred_at desc
     limit 100`,
    values
  );

  res.json({ transactions: result.rows });
}

export async function exportTransactions(req: Request, res: Response) {
  const result = await query(
    `select t.occurred_at, a.name as account_name, t.type, t.category, t.description, t.amount
     from transactions t join accounts a on a.id = t.account_id
     where t.business_id = $1 order by t.occurred_at desc`,
    [req.user!.businessId]
  );

  await writeAuditLog({
    businessId: req.user!.businessId,
    userId: req.user!.id,
    action: 'EXPORT_TRANSACTIONS',
    entityType: 'transaction',
    details: { count: result.rowCount }
  });

  const header = 'date,account,type,category,description,amount';
  const rows = result.rows.map((row: any) => [
    row.occurred_at.toISOString(),
    row.account_name,
    row.type,
    row.category,
    String(row.description).replaceAll(',', ' '),
    row.amount
  ].join(','));

  res.header('Content-Type', 'text/csv');
  res.attachment('finflow-transactions.csv');
  res.send([header, ...rows].join('\n'));
}

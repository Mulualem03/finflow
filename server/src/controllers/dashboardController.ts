import type { Request, Response } from 'express';
import { query } from '../config/db.js';

export async function getDashboard(req: Request, res: Response) {
  const businessId = req.user!.businessId;

  const balances = await query(
    `select coalesce(sum(balance), 0)::numeric as total_balance,
            count(*)::int as account_count
     from accounts where business_id = $1`,
    [businessId]
  );

  const invoiceStats = await query(
    `select status, count(*)::int as count, coalesce(sum(amount), 0)::numeric as total
     from invoices where business_id = $1 group by status`,
    [businessId]
  );

  const approvalStats = await query(
    `select status, count(*)::int as count
     from approvals where business_id = $1 group by status`,
    [businessId]
  );

  const recentTransactions = await query(
    `select t.id, a.name as account_name, t.type, t.category, t.description, t.amount, t.occurred_at
     from transactions t
     join accounts a on a.id = t.account_id
     where t.business_id = $1
     order by t.occurred_at desc
     limit 8`,
    [businessId]
  );

  res.json({
    balances: balances.rows[0],
    invoiceStats: invoiceStats.rows,
    approvalStats: approvalStats.rows,
    recentTransactions: recentTransactions.rows
  });
}

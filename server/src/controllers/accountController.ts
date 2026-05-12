import type { Request, Response } from 'express';
import { query } from '../config/db.js';

export async function listAccounts(req: Request, res: Response) {
  const result = await query(
    `select id, name, account_number, currency, balance, created_at
     from accounts where business_id = $1 order by created_at desc`,
    [req.user!.businessId]
  );
  res.json({ accounts: result.rows });
}

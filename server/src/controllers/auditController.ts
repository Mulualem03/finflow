import type { Request, Response } from 'express';
import { query } from '../config/db.js';

export async function listAuditLogs(req: Request, res: Response) {
  const result = await query(
    `select l.id, l.action, l.entity_type, l.entity_id, l.details, l.created_at, u.name as user_name, u.email as user_email
     from audit_logs l
     join users u on u.id = l.user_id
     where l.business_id = $1
     order by l.created_at desc
     limit 100`,
    [req.user!.businessId]
  );
  res.json({ logs: result.rows });
}

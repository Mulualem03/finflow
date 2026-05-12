import type { Request, Response } from 'express';
import { z } from 'zod';
import { query } from '../config/db.js';
import { writeAuditLog } from '../services/auditService.js';
import { AppError } from '../utils/errors.js';

const approvalSchema = z.object({
  payeeName: z.string().min(2),
  amount: z.number().positive(),
  reason: z.string().min(5)
});

export async function listApprovals(req: Request, res: Response) {
  const result = await query(
    `select a.id, a.payee_name, a.amount, a.reason, a.status, a.decision_note, a.created_at,
            requester.name as requested_by_name,
            approver.name as decided_by_name
     from approvals a
     join users requester on requester.id = a.requested_by
     left join users approver on approver.id = a.decided_by
     where a.business_id = $1
     order by a.created_at desc`,
    [req.user!.businessId]
  );
  res.json({ approvals: result.rows });
}

export async function createApproval(req: Request, res: Response) {
  const data = approvalSchema.parse(req.body);
  const result = await query(
    `insert into approvals (business_id, requested_by, payee_name, amount, reason, status)
     values ($1, $2, $3, $4, $5, 'pending')
     returning id, payee_name, amount, reason, status, created_at`,
    [req.user!.businessId, req.user!.id, data.payeeName, data.amount, data.reason]
  );

  await writeAuditLog({
    businessId: req.user!.businessId,
    userId: req.user!.id,
    action: 'REQUEST_PAYMENT_APPROVAL',
    entityType: 'approval',
    entityId: result.rows[0].id,
    details: { amount: data.amount, payeeName: data.payeeName }
  });

  res.status(201).json({ approval: result.rows[0] });
}

export async function decideApproval(req: Request, res: Response) {
  const schema = z.object({ status: z.enum(['approved', 'rejected']), note: z.string().optional() });
  const data = schema.parse(req.body);

  const result = await query(
    `update approvals set status = $1, decision_note = $2, decided_by = $3, decided_at = now(), updated_at = now()
     where id = $4 and business_id = $5 and status = 'pending'
     returning id, payee_name, amount, reason, status, decision_note`,
    [data.status, data.note ?? null, req.user!.id, req.params.id, req.user!.businessId]
  );

  if (!result.rowCount) throw new AppError('Pending approval not found', 404);

  await writeAuditLog({
    businessId: req.user!.businessId,
    userId: req.user!.id,
    action: data.status === 'approved' ? 'APPROVE_PAYMENT' : 'REJECT_PAYMENT',
    entityType: 'approval',
    entityId: req.params.id,
    details: { note: data.note ?? null }
  });

  res.json({ approval: result.rows[0] });
}

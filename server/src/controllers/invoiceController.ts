import type { Request, Response } from 'express';
import { z } from 'zod';
import { query } from '../config/db.js';
import { writeAuditLog } from '../services/auditService.js';
import { AppError } from '../utils/errors.js';

const invoiceSchema = z.object({
  clientName: z.string().min(2),
  clientEmail: z.string().email(),
  amount: z.number().positive(),
  dueDate: z.string().min(10),
  notes: z.string().optional()
});

export async function listInvoices(req: Request, res: Response) {
  const result = await query(
    `select id, client_name, client_email, amount, status, due_date, notes, created_at
     from invoices where business_id = $1 order by created_at desc`,
    [req.user!.businessId]
  );
  res.json({ invoices: result.rows });
}

export async function createInvoice(req: Request, res: Response) {
  const data = invoiceSchema.parse(req.body);
  const result = await query(
    `insert into invoices (business_id, client_name, client_email, amount, due_date, notes, status)
     values ($1, $2, $3, $4, $5, $6, 'sent')
     returning id, client_name, client_email, amount, status, due_date, notes, created_at`,
    [req.user!.businessId, data.clientName, data.clientEmail, data.amount, data.dueDate, data.notes ?? null]
  );

  await writeAuditLog({
    businessId: req.user!.businessId,
    userId: req.user!.id,
    action: 'CREATE_INVOICE',
    entityType: 'invoice',
    entityId: result.rows[0].id,
    details: { amount: data.amount, clientName: data.clientName }
  });

  res.status(201).json({ invoice: result.rows[0] });
}

export async function updateInvoiceStatus(req: Request, res: Response) {
  const schema = z.object({ status: z.enum(['draft', 'sent', 'paid', 'overdue', 'cancelled']) });
  const data = schema.parse(req.body);
  const result = await query(
    `update invoices set status = $1, updated_at = now()
     where id = $2 and business_id = $3
     returning id, client_name, client_email, amount, status, due_date, notes`,
    [data.status, req.params.id, req.user!.businessId]
  );

  if (!result.rowCount) throw new AppError('Invoice not found', 404);

  await writeAuditLog({
    businessId: req.user!.businessId,
    userId: req.user!.id,
    action: 'UPDATE_INVOICE_STATUS',
    entityType: 'invoice',
    entityId: req.params.id,
    details: { status: data.status }
  });

  res.json({ invoice: result.rows[0] });
}

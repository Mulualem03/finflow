import { query } from '../config/db.js';

export async function writeAuditLog(input: {
  businessId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
}) {
  await query(
    `insert into audit_logs (business_id, user_id, action, entity_type, entity_id, details)
     values ($1, $2, $3, $4, $5, $6)`,
    [input.businessId, input.userId, input.action, input.entityType, input.entityId ?? null, input.details ?? {}]
  );
}

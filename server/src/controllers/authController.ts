import type { Request, Response } from 'express';
import { z } from 'zod';
import { query } from '../config/db.js';
import { comparePassword, hashPassword, signToken } from '../utils/auth.js';
import { AppError } from '../utils/errors.js';
import { writeAuditLog } from '../services/auditService.js';

const registerSchema = z.object({
  businessName: z.string().min(2),
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function register(req: Request, res: Response) {
  const data = registerSchema.parse(req.body);
  const existing = await query<{ id: string }>('select id from users where email = $1', [data.email]);
  if (existing.rowCount) throw new AppError('Email is already registered', 409);

  const business = await query<{ id: string }>(
    'insert into businesses (name) values ($1) returning id',
    [data.businessName]
  );

  const passwordHash = await hashPassword(data.password);
  const user = await query<{ id: string; email: string; role: 'owner'; business_id: string; name: string }>(
    `insert into users (business_id, name, email, password_hash, role)
     values ($1, $2, $3, $4, 'owner') returning id, business_id, name, email, role`,
    [business.rows[0].id, data.name, data.email.toLowerCase(), passwordHash]
  );

  await writeAuditLog({
    businessId: user.rows[0].business_id,
    userId: user.rows[0].id,
    action: 'REGISTER_BUSINESS',
    entityType: 'business',
    entityId: business.rows[0].id
  });

  const token = signToken({
    id: user.rows[0].id,
    email: user.rows[0].email,
    role: user.rows[0].role,
    businessId: user.rows[0].business_id
  });

  res.status(201).json({ token, user: toUser(user.rows[0]) });
}

export async function login(req: Request, res: Response) {
  const data = loginSchema.parse(req.body);
  const result = await query<{
    id: string;
    business_id: string;
    name: string;
    email: string;
    password_hash: string;
    role: 'owner' | 'finance_manager' | 'viewer';
  }>('select * from users where email = $1', [data.email.toLowerCase()]);

  const user = result.rows[0];
  if (!user) throw new AppError('Invalid email or password', 401);

  const valid = await comparePassword(data.password, user.password_hash);
  if (!valid) throw new AppError('Invalid email or password', 401);

  await writeAuditLog({
    businessId: user.business_id,
    userId: user.id,
    action: 'LOGIN',
    entityType: 'user',
    entityId: user.id
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role, businessId: user.business_id });
  res.json({ token, user: toUser(user) });
}

export async function me(req: Request, res: Response) {
  if (!req.user) throw new AppError('Authentication required', 401);
  const result = await query(
    `select id, business_id, name, email, role, created_at from users where id = $1`,
    [req.user.id]
  );
  res.json({ user: toUser(result.rows[0]) });
}

function toUser(user: any) {
  return {
    id: user.id,
    businessId: user.business_id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at
  };
}

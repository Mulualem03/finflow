export type Role = 'owner' | 'finance_manager' | 'viewer';

export type User = {
  id: string;
  businessId: string;
  name: string;
  email: string;
  role: Role;
};

export type DashboardData = {
  balances: { total_balance: string; account_count: number };
  invoiceStats: { status: string; count: number; total: string }[];
  approvalStats: { status: string; count: number }[];
  recentTransactions: Transaction[];
};

export type Transaction = {
  id: string;
  account_name: string;
  account_number?: string;
  type: 'credit' | 'debit';
  category: string;
  description: string;
  amount: string;
  occurred_at: string;
};

export type Account = {
  id: string;
  name: string;
  account_number: string;
  currency: string;
  balance: string;
};

export type Invoice = {
  id: string;
  client_name: string;
  client_email: string;
  amount: string;
  status: string;
  due_date: string;
  notes?: string;
};

export type Approval = {
  id: string;
  payee_name: string;
  amount: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  decision_note?: string;
  requested_by_name: string;
  decided_by_name?: string;
  created_at: string;
};

export type AuditLog = {
  id: string;
  action: string;
  entity_type: string;
  entity_id?: string;
  details: Record<string, unknown>;
  user_name: string;
  user_email: string;
  created_at: string;
};

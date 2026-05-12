import { Router } from 'express';
import { listAccounts } from '../controllers/accountController.js';
import { listAuditLogs } from '../controllers/auditController.js';
import { createApproval, decideApproval, listApprovals } from '../controllers/approvalController.js';
import { getDashboard } from '../controllers/dashboardController.js';
import { createInvoice, listInvoices, updateInvoiceStatus } from '../controllers/invoiceController.js';
import { exportTransactions, listTransactions } from '../controllers/transactionController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

export const appRoutes = Router();

appRoutes.use(requireAuth);
appRoutes.get('/dashboard', getDashboard);
appRoutes.get('/accounts', listAccounts);
appRoutes.get('/transactions', listTransactions);
appRoutes.get('/transactions/export', requireRole(['owner', 'finance_manager']), exportTransactions);
appRoutes.get('/invoices', listInvoices);
appRoutes.post('/invoices', requireRole(['owner', 'finance_manager']), createInvoice);
appRoutes.patch('/invoices/:id/status', requireRole(['owner', 'finance_manager']), updateInvoiceStatus);
appRoutes.get('/approvals', listApprovals);
appRoutes.post('/approvals', requireRole(['owner', 'finance_manager']), createApproval);
appRoutes.patch('/approvals/:id/decision', requireRole(['owner', 'finance_manager']), decideApproval);
appRoutes.get('/audit-logs', requireRole(['owner']), listAuditLogs);

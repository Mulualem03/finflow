import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { StatCard } from '../components/StatCard';
import type { DashboardData } from '../types';
import { date, money, title } from '../utils/format';

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    api.get('/dashboard').then((response) => setData(response.data));
  }, []);

  if (!data) return <p>Loading dashboard...</p>;

  const pending = data.approvalStats.find((item) => item.status === 'pending')?.count || 0;
  const unpaidTotal = data.invoiceStats.filter((item) => item.status !== 'paid').reduce((sum, item) => sum + Number(item.total), 0);

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-moss">Operations overview</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight">Business banking dashboard</h1>
        <p className="mt-2 max-w-2xl text-ink/60">Monitor cash, invoices, approvals, and recent account activity.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <StatCard label="Total balance" value={money(data.balances.total_balance)} helper={`${data.balances.account_count} active accounts`} />
        <StatCard label="Unpaid invoices" value={money(unpaidTotal)} helper="Sent, overdue, and draft invoices" />
        <StatCard label="Pending approvals" value={String(pending)} helper="Payments waiting for decision" />
      </div>

      <section className="mt-8 rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
        <h2 className="text-xl font-black">Recent transactions</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-ink/50"><tr><th className="py-3">Date</th><th>Account</th><th>Category</th><th>Description</th><th className="text-right">Amount</th></tr></thead>
            <tbody>
              {data.recentTransactions.map((tx) => (
                <tr key={tx.id} className="border-t border-ink/10">
                  <td className="py-4">{date(tx.occurred_at)}</td>
                  <td>{tx.account_name}</td>
                  <td>{title(tx.category)}</td>
                  <td>{tx.description}</td>
                  <td className={`text-right font-bold ${tx.type === 'credit' ? 'text-green-700' : 'text-rust'}`}>{tx.type === 'credit' ? '+' : '-'}{money(tx.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

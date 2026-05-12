import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { money } from '../utils/format';

type Transaction = {
  id: string;
  account_name: string;
  account_number?: string;
  amount: string | number;
  type: 'credit' | 'debit';
  category: string;
  description: string;
  occurred_at?: string;
};

function safeDate(value?: string) {
  if (!value) {
    return 'No date';
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium'
  }).format(parsed);
}

export function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  async function loadTransactions() {
    try {
      setError('');

      const response = await api.get('/transactions', {
        params: {
          q,
          category
        }
      });

      setTransactions(response.data.transactions || []);
    } catch (err) {
      setError('Transactions could not be loaded. Check the API server and login session.');
      console.error(err);
    }
  }

  async function exportCsv() {
    try {
      setError('');

      const response = await api.get('/transactions/export', {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');

      link.href = url;
      link.setAttribute('download', 'finflow-transactions.csv');

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('CSV export failed. Please sign in again and try once more.');
      console.error(err);
    }
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  return (
    <section className="space-y-6">
      <div>
        <p className="section-label">Account activity</p>
        <h1 className="page-title">Transactions</h1>
        <p className="page-subtitle">
          Search, filter, and export business account activity.
        </p>
      </div>

      {error && (
        <div className="card p-4 border-rust text-rust">
          {error}
        </div>
      )}

      <div className="card p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
          <input
            className="input"
            placeholder="Search description or category"
            value={q}
            onChange={(event) => setQ(event.target.value)}
          />

          <input
            className="input"
            placeholder="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          />

          <div className="flex gap-2">
            <button className="btn-secondary" onClick={loadTransactions}>
              Filter
            </button>
            <button className="btn-primary" onClick={exportCsv}>
              Export CSV
            </button>
          </div>
        </div>
      </div>

      <div className="card p-5 overflow-x-auto">
        {transactions.length === 0 ? (
          <p className="text-muted">No transactions found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted border-b border-line">
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Account</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Description</th>
                <th className="py-3 text-right">Amount</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-line last:border-0">
                  <td className="py-4 pr-4">{safeDate(transaction.occurred_at)}</td>
                  <td className="py-4 pr-4">{transaction.account_name}</td>
                  <td className="py-4 pr-4">{transaction.category}</td>
                  <td className="py-4 pr-4">{transaction.description}</td>
                  <td
                    className={`py-4 text-right font-semibold ${
                      transaction.type === 'credit' ? 'text-green-700' : 'text-rust'
                    }`}
                  >
                    {transaction.type === 'credit' ? '+' : '-'}
                    {money(Math.abs(Number(transaction.amount)))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

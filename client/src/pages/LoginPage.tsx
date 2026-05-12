import { FormEvent, useState } from 'react';
import { Landmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('owner@finflow.local');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await login(email, password);
    } catch {
      setError('Check your email and password.');
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-cream px-4 text-ink">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-[2rem] border border-ink/10 bg-card p-8 shadow-sm">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-cream"><Landmark /></div>
          <div>
            <h1 className="text-3xl font-black">FinFlow</h1>
            <p className="text-sm text-ink/60">Business banking operations</p>
          </div>
        </div>
        <label className="text-sm font-bold">Email</label>
        <input className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none focus:border-amber" value={email} onChange={(event) => setEmail(event.target.value)} />
        <label className="mt-5 block text-sm font-bold">Password</label>
        <input type="password" className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none focus:border-amber" value={password} onChange={(event) => setPassword(event.target.value)} />
        {error ? <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}
        <button className="mt-6 w-full rounded-2xl bg-ink px-5 py-3 font-black text-cream transition hover:opacity-90">Sign in</button>
        <div className="mt-6 rounded-2xl bg-cream p-4 text-sm text-ink/70">
          <p className="font-bold text-ink">Demo users</p>
          <p>owner@finflow.local</p>
          <p>manager@finflow.local</p>
          <p>viewer@finflow.local</p>
        </div>
      </form>
    </div>
  );
}

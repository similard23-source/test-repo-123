import type { SyntheticEvent } from 'react';
import { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const payload = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(payload.error ?? 'Login failed.');
      return;
    }

    window.location.href = '/dashboard';
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <label className="block text-sm"><span className="font-bold text-slate-700">Email</span><input className="input-control mt-1.5" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label className="block text-sm"><span className="font-bold text-slate-700">Password</span><input className="input-control mt-1.5" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button className="btn-primary w-full disabled:opacity-60" type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Log in'}</button>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </form>
  );
}

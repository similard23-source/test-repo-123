import type { SyntheticEvent } from 'react';
import { useState } from 'react';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const payload = await res.json();
    setLoading(false);

    if (!res.ok) {
      setStatus(payload.error ?? 'Signup failed.');
      return;
    }

    if (payload.needsEmailConfirm) {
      setStatus('Акаунт створено. Підтверди email і потім увійди в акаунт.');
      return;
    }

    window.location.href = '/dashboard';
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <label className="block text-sm"><span className="font-bold text-slate-700">Email</span><input className="input-control mt-1.5" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label className="block text-sm"><span className="font-bold text-slate-700">Password</span><input className="input-control mt-1.5" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button className="btn-primary w-full disabled:opacity-60" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
      {status ? <p className="text-sm text-slate-600">{status}</p> : null}
    </form>
  );
}

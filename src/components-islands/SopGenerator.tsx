import { useState } from 'react';
import { buildSopDraft } from '@/lib/sop';

export default function SopGenerator() {
  const [form, setForm] = useState({ processName: 'Weekly inventory sync', goal: 'Keep stock data accurate', ownerRole: 'Ops manager', triggers: 'Every Monday 9:00', toolsUsed: 'Shopify, Sheets', steps: 'Open Shopify export\nUpdate warehouse sheet\nReview mismatches', qaChecks: 'Validate top 20 SKUs', escalationPath: 'Escalate to Head of Ops in Slack' });
  const output = buildSopDraft(form);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-2">
        {Object.entries(form).map(([key, value]) => (
          <label key={key} className="block text-sm">
            <span className="mb-1.5 block font-bold capitalize text-slate-700">{key}</span>
            {key === 'steps' ? (
              <textarea className="input-control h-28" value={value} onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))} />
            ) : (
              <input className="input-control" value={value} onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))} />
            )}
          </label>
        ))}
      </div>
      <div className="surface-card">
        <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-800">{output}</pre>
        <div className="mt-3 flex gap-2">
          <button className="btn-primary px-4 py-2 text-sm" onClick={() => navigator.clipboard.writeText(output)}>Copy</button>
          <button className="btn-secondary px-4 py-2 text-sm">Download markdown (soon)</button>
        </div>

        <div className="mt-4 rounded-lg border border-brand-200 bg-brand-50 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase text-brand-700">Basic mode</p>
          <p className="mt-1 text-sm text-slate-800">
            This is a baseline SOP generator. For advanced templates, richer exports, and progressive workflows, create an account.
          </p>
          <a href="/signup" className="btn-primary mt-3 px-4 py-2 text-sm">
            Unlock advanced generator
          </a>
        </div>
      </div>
    </div>
  );
}

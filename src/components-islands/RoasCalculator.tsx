import { useMemo, useState } from 'react';
import { calculateRoas, type RoasInputs } from '@/lib/calculators';

type RoasForm = {
  aov: number;
  grossMarginPct: number;
  cogs: number;
  shipping: number;
  paymentFees: number;
  returnRatePct: number;
  adSpend: number;
  optionalDiscountRatePct: number;
  optionalAgencyFeePct: number;
};

const roasFields: Array<{ key: keyof RoasForm; label: string; step?: string }> = [
  { key: 'aov', label: 'AOV (USD)', step: '0.1' },
  { key: 'grossMarginPct', label: 'Gross margin (%)', step: '0.1' },
  { key: 'cogs', label: 'COGS (USD)', step: '0.1' },
  { key: 'shipping', label: 'Shipping (USD)', step: '0.1' },
  { key: 'paymentFees', label: 'Payment fees (USD)', step: '0.1' },
  { key: 'returnRatePct', label: 'Return rate (%)', step: '0.1' },
  { key: 'adSpend', label: 'Ad spend per order (USD)', step: '0.1' },
  { key: 'optionalDiscountRatePct', label: 'Discount rate (%)', step: '0.1' },
  { key: 'optionalAgencyFeePct', label: 'Agency fee (%)', step: '0.1' }
];

const money = (value: number) => `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function RoasCalculator() {
  const [form, setForm] = useState<RoasForm>({
    aov: 85,
    grossMarginPct: 65,
    cogs: 18,
    shipping: 7,
    paymentFees: 3,
    returnRatePct: 8,
    adSpend: 30,
    optionalDiscountRatePct: 0,
    optionalAgencyFeePct: 0
  });
  const [cacMode, setCacMode] = useState<RoasInputs['cacMode']>('channel-specific');

  const result = useMemo(() => calculateRoas({ ...form, cacMode }), [form, cacMode]);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="surface-card space-y-3">
        {roasFields.map((field) => (
          <label key={field.key} className="block text-sm">
            <span className="mb-1.5 block font-bold text-slate-700">{field.label}</span>
            <input
              className="input-control"
              type="number"
              step={field.step}
              value={form[field.key]}
              onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: Number(e.target.value) }))}
            />
          </label>
        ))}

        <label className="block text-sm">
          <span className="mb-1.5 block font-bold text-slate-700">CAC mode</span>
          <select
            className="input-control"
            value={cacMode}
            onChange={(e) => setCacMode(e.target.value as RoasInputs['cacMode'])}
          >
            <option value="channel-specific">Channel-specific CAC</option>
            <option value="blended">Blended CAC</option>
          </select>
        </label>
      </div>

      <div className="surface-card">
        <h3 className="text-xl font-black text-slate-950">Profitability readout</h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-brand-50 p-4 ring-1 ring-brand-100">
            <p className="text-xs font-bold uppercase text-brand-700">Break-even ROAS</p>
            <p className="mt-1 text-3xl font-black text-brand-700">{result.breakEvenRoas.toFixed(2)}x</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="text-xs font-bold uppercase text-slate-600">Break-even CPA</p>
            <p className="mt-1 text-3xl font-black text-slate-950">{money(result.breakEvenCpa)}</p>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase text-slate-600">Per-order economics</p>
          <p className="mt-1 text-xl font-black text-slate-950">Profit per order: {money(result.profitPerOrder)}</p>
        </div>

        <div className="mt-3 rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase text-slate-600">Target ROAS range</p>
          <p className="mt-1 text-xl font-black text-slate-950">{result.targetRoasLow.toFixed(2)}x - {result.targetRoasHigh.toFixed(2)}x</p>
        </div>

        <div className="mt-3 rounded-lg border border-brand-200 bg-brand-50 p-4">
          <p className="text-xs font-bold uppercase text-brand-700">CAC mode note</p>
          <p className="mt-1 text-sm text-brand-700">{result.modeNote}</p>
        </div>

        <div className="mt-4 rounded-lg border border-brand-200 bg-brand-50 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase text-brand-700">Basic mode</p>
          <p className="mt-1 text-sm text-slate-800">
            This is a baseline calculator. For advanced and more accurate profitability modeling, create an account.
          </p>
          <a href="/signup" className="btn-primary mt-3 px-4 py-2 text-sm">
            Unlock advanced calculator
          </a>
        </div>
      </div>
    </div>
  );
}

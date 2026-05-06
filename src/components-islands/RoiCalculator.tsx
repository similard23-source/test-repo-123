import { useMemo, useState } from 'react';
import { calculateRoi } from '@/lib/calculators';

type RoiForm = {
  teamSize: number;
  hourlyCost: number;
  hoursSavedWeekly: number;
  implementationCost: number;
  monthlyToolCost: number;
  errorReductionPct: number;
  revenueUpliftPct: number;
};

const roiFields: Array<{ key: keyof RoiForm; label: string; step?: string }> = [
  { key: 'teamSize', label: 'Team size' },
  { key: 'hourlyCost', label: 'Hourly cost (USD)', step: '0.1' },
  { key: 'hoursSavedWeekly', label: 'Hours saved per week', step: '0.1' },
  { key: 'implementationCost', label: 'Implementation cost (USD)', step: '0.1' },
  { key: 'monthlyToolCost', label: 'Monthly tool cost (USD)', step: '0.1' },
  { key: 'errorReductionPct', label: 'Error reduction (%)', step: '0.1' },
  { key: 'revenueUpliftPct', label: 'Revenue uplift (%)', step: '0.1' }
];

const money = (value: number) => `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export default function RoiCalculator() {
  const [form, setForm] = useState<RoiForm>({
    teamSize: 5,
    hourlyCost: 40,
    hoursSavedWeekly: 8,
    implementationCost: 2500,
    monthlyToolCost: 399,
    errorReductionPct: 10,
    revenueUpliftPct: 0
  });

  const result = useMemo(() => calculateRoi(form), [form]);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="surface-card space-y-3">
        {roiFields.map((field) => (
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
      </div>

      <div className="surface-card">
        <h3 className="text-xl font-black text-slate-950">ROI results</h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-brand-50 p-4 ring-1 ring-brand-100">
            <p className="text-xs font-bold uppercase text-brand-700">Monthly savings</p>
            <p className="mt-1 text-3xl font-black text-brand-700">{money(result.monthlySavings)}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="text-xs font-bold uppercase text-slate-600">Payback period</p>
            <p className="mt-1 text-3xl font-black text-slate-950">{result.paybackMonths.toFixed(1)} mo</p>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase text-slate-600">ROI horizon</p>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="text-xs text-slate-500">3m</p>
              <p className="font-black text-slate-950">{result.roi3}%</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="text-xs text-slate-500">6m</p>
              <p className="font-black text-slate-950">{result.roi6}%</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="text-xs text-slate-500">12m</p>
              <p className="font-black text-slate-950">{result.roi12}%</p>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase text-slate-600">Scenario output (monthly)</p>
          <div className="mt-2 space-y-1 text-sm">
            <p>Conservative: <strong>{money(result.scenarios.conservative)}</strong></p>
            <p>Base: <strong>{money(result.scenarios.base)}</strong></p>
            <p>Aggressive: <strong>{money(result.scenarios.aggressive)}</strong></p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-brand-200 bg-brand-50 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase text-brand-700">Basic mode</p>
          <p className="mt-1 text-sm text-slate-800">
            This is a baseline calculator. For advanced, more accurate and progressive planning tools, create an account.
          </p>
          <a href="/signup" className="btn-primary mt-3 px-4 py-2 text-sm">
            Unlock advanced calculator
          </a>
        </div>
      </div>
    </div>
  );
}

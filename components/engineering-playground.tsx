"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

const INITIAL = { opening: "120", received: "24", issued: "31", actual: "113" };

function numeric(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function EngineeringPlayground() {
  const [values, setValues] = useState(INITIAL);
  const expected = numeric(values.opening) + numeric(values.received) - numeric(values.issued);
  const actual = numeric(values.actual);
  const variance = actual - expected;
  const inputs: { key: keyof typeof INITIAL; label: string }[] = [
    { key: "opening", label: "Opening stock" },
    { key: "received", label: "Stock received" },
    { key: "issued", label: "Stock issued" },
    { key: "actual", label: "Counted closing stock" },
  ];

  return (
    <section className="space-y-5" aria-labelledby="playground-heading">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Interactive reconciliation demo</p>
        <h2 id="playground-heading" className="mt-1 text-2xl font-bold">Engineering playground</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Adjust the stock movements to see how a reconciliation invariant exposes a mismatch. All calculations stay in this browser.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {inputs.map(({ key, label }) => <label key={key} className="space-y-1.5 text-sm font-medium">
          <span>{label}</span>
          <input type="number" min="0" step="1" inputMode="numeric" value={values[key]} onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))} className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 dark:border-slate-700 dark:bg-slate-900" />
        </label>)}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B101D]">
        <p className="font-mono text-sm">Expected closing = opening + received − issued</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{numeric(values.opening)} + {numeric(values.received)} − {numeric(values.issued)} = <strong className="text-slate-900 dark:text-white">{expected}</strong></p>
        <div className={`mt-4 rounded-lg p-4 ${variance === 0 ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200" : "bg-amber-50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-200"}`} aria-live="polite">
          <p className="text-sm font-semibold">{variance === 0 ? "Counts reconcile" : `Variance: ${variance > 0 ? "+" : ""}${variance}`}</p>
          <p className="mt-1 text-xs">Counted closing stock {actual} {variance === 0 ? "matches" : "does not match"} the expected closing stock {expected}.</p>
        </div>
      </div>
      <button type="button" onClick={() => setValues(INITIAL)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm hover:border-cyan-500 dark:border-slate-700"><RotateCcw className="h-4 w-4" />Reset example</button>
      <p className="text-xs leading-relaxed text-slate-500">Demo only. Real stock workflows need their own unit definitions, returns rules, authorization, and persisted audit history.</p>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const NODES = [
  { id: "operator", x: 100, y: 215, label: "Operator", detail: "Starts a bounded task or enters an operational record.", project: "wa-agent-deterministic-whatsapp-control-plane" },
  { id: "message", x: 280, y: 95, label: "Input boundary", detail: "Authenticate and normalize incoming messages before interpreting commands.", project: "wa-agent-deterministic-whatsapp-control-plane" },
  { id: "rules", x: 280, y: 335, label: "Workflow rules", detail: "Translate work into explicit states, validation rules, and reconciliation checks.", project: "franchise-expense-management-system" },
  { id: "router", x: 470, y: 95, label: "Command router", detail: "Validate the requested operation and hand it to the right execution path.", project: "wa-agent-deterministic-whatsapp-control-plane" },
  { id: "ledger", x: 470, y: 335, label: "Ledger & inventory", detail: "Keep source entries and derived balances reviewable across shifts or routes.", project: "pepsi-stock-balance-distribution-route-portal" },
  { id: "process", x: 665, y: 95, label: "Process supervisor", detail: "Track long-running work, session state, and cancellation behavior.", project: "wa-agent-deterministic-whatsapp-control-plane" },
  { id: "state", x: 665, y: 335, label: "Persistent state", detail: "Use storage and audit history to explain recovery and calculated results.", project: "franchise-expense-management-system" },
];

const EDGES: [string, string][] = [
  ["operator", "message"], ["operator", "rules"], ["message", "router"],
  ["rules", "ledger"], ["router", "process"], ["ledger", "state"],
  ["process", "state"],
];

export function EngineeringGraph() {
  const [activeId, setActiveId] = useState("router");
  const active = NODES.find((node) => node.id === activeId) ?? NODES[0];
  const points = new Map(NODES.map((node) => [node.id, node]));

  return (
    <section className="space-y-5" aria-labelledby="graph-heading">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Interactive system map</p>
        <h2 id="graph-heading" className="mt-1 text-2xl font-bold">Engineering graph</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Explore the connections between human input, validation, process control, and operational state in documented projects.</p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#0B101D]">
        <svg viewBox="0 0 780 430" role="group" aria-label="Interactive graph of engineering system components" className="h-auto min-w-[680px] w-full">
          {EDGES.map(([from, to]) => {
            const start = points.get(from)!;
            const end = points.get(to)!;
            return <line key={`${from}-${to}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="3" />;
          })}
          {NODES.map((node) => <g key={node.id} role="button" tabIndex={0} aria-label={`${node.label}. ${node.detail}`} aria-pressed={node.id === activeId} onClick={() => setActiveId(node.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveId(node.id); } }} className="cursor-pointer outline-none">
            <circle cx={node.x} cy={node.y} r={node.id === activeId ? 56 : 48} className={node.id === activeId ? "fill-cyan-600 stroke-cyan-300" : "fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600"} strokeWidth="3" />
            <text x={node.x} y={node.y - 2} textAnchor="middle" className={node.id === activeId ? "fill-white text-[13px] font-semibold" : "fill-slate-800 dark:fill-slate-100 text-[13px] font-semibold"}>{node.label}</text>
            <text x={node.x} y={node.y + 17} textAnchor="middle" className={node.id === activeId ? "fill-cyan-100 text-[10px]" : "fill-slate-500 dark:fill-slate-400 text-[10px]"}>select node</text>
          </g>)}
        </svg>
      </div>
      <article aria-live="polite" className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 dark:border-cyan-900 dark:bg-cyan-950/30">
        <h3 className="font-semibold">{active.label}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{active.detail}</p>
        <Link href={`/case-studies/${active.project}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700 dark:text-cyan-300 hover:underline">View related case study <ArrowRight className="h-4 w-4" /></Link>
      </article>
    </section>
  );
}

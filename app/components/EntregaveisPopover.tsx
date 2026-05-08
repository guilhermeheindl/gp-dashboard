"use client";

import { useState, useRef, useEffect } from "react";
import { ClipboardList, CheckCircle2, X } from "lucide-react";
import { Deliverable } from "@/app/data/mock";

type Props = { deliverables: Deliverable[] };

export default function EntregaveisPopover({ deliverables }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        title="Entregáveis"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors text-xs font-medium"
      >
        <ClipboardList size={14} />
        <span>Entregáveis</span>
        <span className="bg-zinc-700 text-zinc-300 rounded-full px-1.5 py-0.5 text-[10px] font-bold ml-0.5">
          {deliverables.length}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
            <span className="text-white text-xs font-semibold">Entregáveis do Projeto</span>
            <button onClick={() => setOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
              <X size={13} />
            </button>
          </div>
          <div className="p-3 space-y-1">
            {deliverables.map((d) => (
              <div key={d.id} className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-zinc-800/60 transition-colors">
                <CheckCircle2 size={13} className="text-indigo-400 shrink-0" />
                <span className="text-sm text-zinc-200">{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

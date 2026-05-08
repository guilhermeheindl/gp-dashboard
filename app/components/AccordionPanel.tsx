"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

type Props = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export default function AccordionPanel({ title, children, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-zinc-800/50 transition-colors"
      >
        <span className="text-sm font-semibold text-white">{title}</span>
        <ChevronDown
          size={16}
          className={clsx("text-zinc-400 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && <div className="px-5 pb-5 pt-1 border-t border-zinc-800">{children}</div>}
    </div>
  );
}

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import clsx from "clsx";

type Props = {
  title: string;
  badge?: string;
  logoPath?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export default function SectionBlock({ title, badge, logoPath, children, defaultOpen = true }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-zinc-800/40 transition-colors"
      >
        <div className="flex items-center gap-3">
          {logoPath && (
            <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden shrink-0">
              <Image src={logoPath} alt="" width={24} height={24} className="object-contain" />
            </div>
          )}
          <span className="text-base font-bold text-white">{title}</span>
          {badge && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700 font-medium">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          size={16}
          className={clsx("text-zinc-400 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && <div className="border-t border-zinc-800">{children}</div>}
    </div>
  );
}

"use client";

import { Calendar } from "lucide-react";

type Props = {
  startDate: string;
  endDate: string;
  onStartChange: (v: string) => void;
  onEndChange: (v: string) => void;
};

export default function DateRangePicker({ startDate, endDate, onStartChange, onEndChange }: Props) {
  return (
    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2">
      <Calendar size={14} className="text-zinc-500 shrink-0" />
      <input
        type="date"
        value={startDate}
        onChange={(e) => onStartChange(e.target.value)}
        className="bg-transparent text-zinc-300 text-sm outline-none [color-scheme:dark] cursor-pointer"
      />
      <span className="text-zinc-600 text-sm">→</span>
      <input
        type="date"
        value={endDate}
        onChange={(e) => onEndChange(e.target.value)}
        className="bg-transparent text-zinc-300 text-sm outline-none [color-scheme:dark] cursor-pointer"
      />
    </div>
  );
}

import { Material } from "@/app/data/mock";
import { Layers, Circle } from "lucide-react";

type Props = { materiais: Material[] };

export default function MateriaisBlock({ materiais }: Props) {
  if (!materiais.length) return null;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800">
        <Layers size={16} className="text-zinc-400" />
        <span className="text-white font-bold text-base">Materiais em Produção</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700 font-medium">
          {materiais.length}
        </span>
      </div>
      <ul className="divide-y divide-zinc-800/60">
        {materiais.map((m, i) => (
          <li key={m.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-zinc-800/30 transition-colors">
            <span className="text-zinc-600 text-xs font-mono w-5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
            <Circle size={7} className="text-indigo-400 fill-indigo-400 shrink-0" />
            <span className="text-zinc-200 text-sm">{m.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

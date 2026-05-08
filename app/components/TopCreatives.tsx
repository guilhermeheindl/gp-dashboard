import { Image, Video, LayoutGrid, Trophy } from "lucide-react";
import { Creative } from "@/app/data/mock";
import clsx from "clsx";

const typeIcon: Record<Creative["type"], React.ReactNode> = {
  imagem: <Image size={14} className="text-zinc-400" />,
  video: <Video size={14} className="text-zinc-400" />,
  carrossel: <LayoutGrid size={14} className="text-zinc-400" />,
};

const rankColor = ["text-yellow-400", "text-zinc-400", "text-orange-600"];

type Props = { creatives: Creative[] };

function fmt(n: number) {
  return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function TopCreatives({ creatives }: Props) {
  return (
    <div className="px-5 pb-5">
      <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-3">Top 3 Criativos</p>
      <div className="space-y-2">
        {creatives.map((c, i) => (
          <div key={c.id} className="flex items-center gap-3 bg-zinc-800/50 rounded-lg p-3 border border-zinc-700/50">
            <div className={clsx("flex items-center justify-center w-6 shrink-0", rankColor[i])}>
              <Trophy size={14} />
            </div>
            <div className="w-8 h-8 rounded-lg bg-zinc-700 flex items-center justify-center shrink-0">
              {typeIcon[c.type]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium truncate">{c.name}</p>
              <p className="text-xs text-zinc-500 capitalize">{c.type}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-bold text-emerald-400">{c.roas.toFixed(1)}x ROAS</p>
              <p className="text-xs text-zinc-500">{c.compras} compras · {fmt(c.investimento)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

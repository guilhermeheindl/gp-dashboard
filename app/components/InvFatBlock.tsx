import { InvFat } from "@/app/data/mock";

type Props = { data: InvFat; clientStatus: string };

function fmt(n: number) {
  return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function barColor(pct: number) {
  if (pct >= 100) return "bg-emerald-500";
  if (pct >= 70) return "bg-yellow-400";
  return "bg-red-500";
}

function pctColor(pct: number) {
  if (pct >= 100) return "text-emerald-400";
  if (pct >= 70) return "text-yellow-400";
  return "text-red-400";
}

export default function InvFatBlock({ data, clientStatus }: Props) {
  const totalInvestido = data.metaInvestimento + data.googleInvestimento;
  const pctInvest = (totalInvestido / data.metaInvestimentoMeta) * 100;
  const pctFat = (data.faturamentoAtingido / data.faturamentoMeta) * 100;

  const flagColor =
    clientStatus === "ativo"
      ? "bg-emerald-500"
      : clientStatus === "pausado"
      ? "bg-yellow-400"
      : "bg-blue-400";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      {/* Header labels */}
      <div className="flex items-center px-5 py-2 border-b border-zinc-800 gap-0">
        <div className="w-16 shrink-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">Flag</span>
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">Meta Invest.</span>
        </div>
        <div className="w-32 shrink-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">Atingido</span>
        </div>
        <div className="w-52 shrink-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">% Invest.</span>
        </div>
        <div className="w-px h-4 bg-zinc-700 mx-4 shrink-0" />
        <div className="w-32 shrink-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">Meta Fat.</span>
        </div>
        <div className="w-36 shrink-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">Fat. Atingido</span>
        </div>
        <div className="w-52 shrink-0">
          <span className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold">% Fat.</span>
        </div>
      </div>

      {/* Data row */}
      <div className="flex items-center px-5 py-4 gap-0">
        {/* Flag — large circle */}
        <div className="w-16 shrink-0 flex items-center">
          <span className={`w-8 h-8 rounded-full inline-block ${flagColor} shadow-lg`} />
        </div>

        {/* Meta Invest. + canal breakdown */}
        <div className="flex-1 min-w-0 flex items-center gap-5">
          <span className="text-white font-bold text-2xl leading-none tabular-nums">{fmt(data.metaInvestimentoMeta)}</span>
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
              Meta Ads:&nbsp;<span className="text-zinc-200 font-medium">{fmt(data.metaInvestimento)}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
              Google:&nbsp;<span className="text-zinc-200 font-medium">{fmt(data.googleInvestimento)}</span>
            </span>
          </div>
        </div>

        {/* Atingido */}
        <div className="w-32 shrink-0">
          <span className="text-white font-semibold text-sm tabular-nums">{fmt(totalInvestido)}</span>
        </div>

        {/* % Invest */}
        <div className="w-52 shrink-0 flex items-center gap-3">
          <div className="flex-1 bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full ${barColor(pctInvest)}`}
              style={{ width: `${Math.min(pctInvest, 100)}%` }}
            />
          </div>
          <span className={`text-sm font-bold tabular-nums w-12 text-right ${pctColor(pctInvest)}`}>
            {pctInvest.toFixed(0)}%
          </span>
        </div>

        {/* Separador */}
        <div className="w-px self-stretch bg-zinc-700 mx-4 shrink-0" />

        {/* Meta Fat */}
        <div className="w-32 shrink-0">
          <span className="text-white font-semibold text-sm tabular-nums">{fmt(data.faturamentoMeta)}</span>
        </div>

        {/* Fat. Atingido */}
        <div className="w-36 shrink-0">
          <span className="text-white font-semibold text-sm tabular-nums">{fmt(data.faturamentoAtingido)}</span>
        </div>

        {/* % Fat */}
        <div className="w-52 shrink-0 flex items-center gap-3">
          <div className="flex-1 bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full ${barColor(pctFat)}`}
              style={{ width: `${Math.min(pctFat, 100)}%` }}
            />
          </div>
          <span className={`text-sm font-bold tabular-nums w-12 text-right ${pctColor(pctFat)}`}>
            {pctFat.toFixed(0)}%
          </span>
        </div>
      </div>
    </div>
  );
}

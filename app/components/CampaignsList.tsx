import { Campaign } from "@/app/data/mock";
import clsx from "clsx";

type Props = { campaigns: Campaign[] };

const statusBadge: Record<Campaign["status"], string> = {
  ativo: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  pausado: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  rascunho: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
};
const statusLabel: Record<Campaign["status"], string> = {
  ativo: "Ativo",
  pausado: "Pausado",
  rascunho: "Rascunho",
};

function fmt(n: number) {
  return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const headers = ["Campanha", "Status", "Investido", "Compras", "Custo/Compra", "Faturamento", "ROAS", "CTR"];

export default function CampaignsList({ campaigns }: Props) {
  return (
    <div className="px-5 pb-5">
      <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-3">Campanhas Ativas</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-zinc-800">
              {headers.map((h) => (
                <th key={h} className="text-left pb-2 pr-5 text-zinc-500 font-medium text-xs uppercase tracking-wider whitespace-nowrap last:pr-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => {
              const custoPorCompra = c.compras > 0 ? c.spent / c.compras : 0;
              return (
                <tr key={c.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                  <td className="py-3 pr-5 text-white font-medium max-w-[200px] truncate">{c.name}</td>
                  <td className="py-3 pr-5">
                    <span className={clsx("text-xs px-2 py-0.5 rounded border font-medium whitespace-nowrap", statusBadge[c.status])}>
                      {statusLabel[c.status]}
                    </span>
                  </td>
                  <td className="py-3 pr-5 text-zinc-300 whitespace-nowrap">{fmt(c.spent)}</td>
                  <td className="py-3 pr-5 text-zinc-300">{c.compras > 0 ? c.compras : "—"}</td>
                  <td className="py-3 pr-5 text-zinc-300 whitespace-nowrap">{c.compras > 0 ? fmt(custoPorCompra) : "—"}</td>
                  <td className="py-3 pr-5 text-zinc-300 whitespace-nowrap">{c.faturamento > 0 ? fmt(c.faturamento) : "—"}</td>
                  <td className="py-3 pr-5">
                    <span className={clsx("font-semibold", c.roas >= 4 ? "text-emerald-400" : c.roas >= 2 ? "text-yellow-400" : "text-zinc-500")}>
                      {c.roas > 0 ? `${c.roas.toFixed(1)}x` : "—"}
                    </span>
                  </td>
                  <td className="py-3 text-zinc-300">{c.ctr > 0 ? `${c.ctr.toFixed(1)}%` : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

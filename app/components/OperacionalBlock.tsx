import { OperacionalData } from "@/app/data/mock";
import { Sparkles, Wallet, Timer, MessageCircle, AlertTriangle, CheckCircle2 } from "lucide-react";

type Props = { data: OperacionalData };

function fmt(n: number) {
  return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function DaysIndicator({ days, label }: { days: number; label: string }) {
  const color = days === 0 ? "text-emerald-400" : days <= 2 ? "text-yellow-400" : "text-red-400";
  const Icon = days === 0 ? CheckCircle2 : AlertTriangle;
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-zinc-400 text-sm">{label}</span>
      <div className={`flex items-center gap-1.5 font-semibold text-sm ${color}`}>
        <Icon size={14} />
        <span>{days === 0 ? "Hoje" : `${days} dia${days > 1 ? "s" : ""}`}</span>
      </div>
    </div>
  );
}

export default function OperacionalBlock({ data }: Props) {
  if (!data.resumoIA) return null;

  return (
    <div className="space-y-3">
      {/* Resumo I.A. */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800">
          <Sparkles size={16} className="text-indigo-400" />
          <span className="text-white font-bold text-base">Resumo Operacional</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 font-medium">
            I.A.
          </span>
        </div>
        <div className="px-5 py-4">
          <p className="text-zinc-300 text-sm leading-relaxed">{data.resumoIA}</p>
        </div>
      </div>

      {/* Métricas operacionais */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Saldo restante */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Wallet size={14} className="text-zinc-400" />
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">01. Saldo Restante</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
                <span className="text-zinc-400 text-sm">Google</span>
              </div>
              <span className="text-white font-semibold text-sm">{fmt(data.saldoGoogle)}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
                <span className="text-zinc-400 text-sm">Meta</span>
              </div>
              <span className="text-white font-semibold text-sm">{fmt(data.saldoMeta)}</span>
            </div>
          </div>
        </div>

        {/* Dias sem otimização */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Timer size={14} className="text-zinc-400" />
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">02. Dias sem Otimização</span>
          </div>
          <div className="divide-y divide-zinc-800/60">
            <DaysIndicator days={data.diasSemOtimizacaoGoogle} label="Google" />
            <DaysIndicator days={data.diasSemOtimizacaoMeta} label="Meta" />
          </div>
        </div>

        {/* Dias sem contato */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle size={14} className="text-zinc-400" />
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Dias sem Contato</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 text-sm">WhatsApp</span>
            </div>
            <div className={`flex items-center gap-1.5 font-semibold text-sm ${data.diasSemContatoWhatsapp === 0 ? "text-emerald-400" : data.diasSemContatoWhatsapp <= 3 ? "text-yellow-400" : "text-red-400"}`}>
              {data.diasSemContatoWhatsapp === 0 ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
              <span>{data.diasSemContatoWhatsapp === 0 ? "Hoje" : `${data.diasSemContatoWhatsapp} dias`}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

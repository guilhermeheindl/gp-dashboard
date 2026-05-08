import { PlatformMetrics } from "@/app/data/mock";

function fmt(n: number, decimals = 2) {
  return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

type ColProps = { label: string; value: string; sub?: string };

function Col({ label, value, sub }: ColProps) {
  return (
    <div className="flex flex-col gap-1 shrink-0">
      <span className="text-zinc-500 text-xs uppercase tracking-wider font-medium whitespace-nowrap">{label}</span>
      <span className="text-white font-bold text-lg leading-none">{value}</span>
      {sub && <span className="text-zinc-500 text-xs">{sub}</span>}
    </div>
  );
}

function Divider() {
  return <div className="w-px self-stretch bg-zinc-800 shrink-0" />;
}

type Props = { metrics: PlatformMetrics };

export default function MetricsGrid({ metrics }: Props) {
  return (
    <div className="px-5 py-4 flex items-center gap-6 flex-wrap">
      <Col label="Investimento" value={fmt(metrics.investimento, 0)} />
      <Divider />
      <Col label="Faturamento" value={fmt(metrics.faturamento, 0)} />
      <Divider />
      <Col label="ROAS" value={`${metrics.roas.toFixed(1)}x`} />
      <Divider />
      <Col label="Compras" value={metrics.compras.toLocaleString("pt-BR")} />
      <Divider />
      <Col label="Ticket Médio" value={fmt(metrics.ticketMedio)} />
      <Divider />
      <Col label="Custo/Compra" value={fmt(metrics.custoPorCompra)} />
      <Divider />
      <Col label="CTR Médio" value={`${metrics.ctr.toFixed(1)}%`} />
    </div>
  );
}

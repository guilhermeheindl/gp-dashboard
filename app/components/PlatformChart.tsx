"use client";

import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { DailyData } from "@/app/data/mock";

type Props = { data: DailyData[] };

function fmtK(v: number) {
  return v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v);
}

export default function PlatformChart({ data }: Props) {
  return (
    <div className="px-5 pb-5">
      <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-3">Últimos 7 dias</p>
      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradFat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          {/* Eixo esquerdo — faturamento */}
          <YAxis
            yAxisId="fat"
            orientation="left"
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={fmtK}
          />
          {/* Eixo direito — investimento */}
          <YAxis
            yAxisId="inv"
            orientation="right"
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={fmtK}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#18181b",
              border: "1px solid #27272a",
              borderRadius: 8,
              color: "#fff",
              fontSize: 12,
            }}
            formatter={(value, name) => [
              `R$ ${Number(value).toLocaleString("pt-BR")}`,
              name === "faturamento" ? "Faturamento" : "Investimento",
            ]}
          />
          <Legend
            wrapperStyle={{ color: "#a1a1aa", fontSize: 12 }}
            formatter={(v) => (v === "faturamento" ? "Faturamento" : "Investimento")}
          />
          {/* Faturamento — área preenchida */}
          <Area
            yAxisId="fat"
            type="monotone"
            dataKey="faturamento"
            stroke="#10b981"
            fill="url(#gradFat)"
            strokeWidth={2}
            dot={false}
          />
          {/* Investimento — linha simples no eixo próprio */}
          <Line
            yAxisId="inv"
            type="monotone"
            dataKey="investimento"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ fill: "#6366f1", r: 3 }}
            activeDot={{ r: 5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { clients, getClientData } from "@/app/data/mock";
import InvFatBlock from "./InvFatBlock";
import EntregaveisPopover from "./EntregaveisPopover";
import SectionBlock from "./SectionBlock";
import MetricsGrid from "./MetricsGrid";
import PlatformChart from "./PlatformChart";
import TopCreatives from "./TopCreatives";
import CampaignsList from "./CampaignsList";
import MateriaisBlock from "./MateriaisBlock";
import OperacionalBlock from "./OperacionalBlock";
import DateRangePicker from "./DateRangePicker";

type Props = { clientId: string };

function defaultStart() {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return d.toISOString().split("T")[0];
}

function defaultEnd() {
  return new Date().toISOString().split("T")[0];
}

export default function ClientDashboard({ clientId }: Props) {
  const client = clients.find((c) => c.id === clientId);
  const data = getClientData(clientId);
  const [startDate, setStartDate] = useState(defaultStart);
  const [endDate, setEndDate] = useState(defaultEnd);

  if (!client) return null;

  const statusLabel: Record<string, string> = {
    ativo: "Ativo",
    pausado: "Pausado",
    em_revisao: "Em Revisão",
  };
  const statusColor: Record<string, string> = {
    ativo: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    pausado: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    em_revisao: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  };

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-6 space-y-4 min-w-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden shrink-0">
            {client.logoPath ? (
              <Image src={client.logoPath} alt={client.name} width={36} height={36} className="object-contain" />
            ) : (
              <span className="text-white font-bold text-sm">{client.logo}</span>
            )}
          </div>
          <div>
            <h1 className="text-white text-xl font-bold">{client.name}</h1>
            <p className="text-zinc-500 text-sm">{client.segment}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onStartChange={setStartDate}
            onEndChange={setEndDate}
          />
          <EntregaveisPopover deliverables={data.deliverables} />
          <span className={`text-xs font-medium px-3 py-1 rounded border ${statusColor[client.status]}`}>
            {statusLabel[client.status]}
          </span>
        </div>
      </div>

      {/* Bloco fixo - Investimento vs Faturamento */}
      <InvFatBlock data={data.invFat} clientStatus={client.status} />

      {/* Bloco 01 - Resumo Executivo */}
      <SectionBlock title="Resumo Executivo" badge="Consolidado" logoPath={client.logoPath}>
        <MetricsGrid metrics={data.resumo} />
        <div className="px-5 pb-5 border-t border-zinc-800 pt-4">
          <PlatformChart data={data.meta.dailyData.map((d, i) => ({
            date: d.date,
            investimento: d.investimento + (data.google.dailyData[i]?.investimento ?? 0),
            faturamento: d.faturamento + (data.google.dailyData[i]?.faturamento ?? 0),
          }))} />
        </div>
      </SectionBlock>

      {/* Bloco 02 - Meta Ads */}
      <SectionBlock title="Meta Ads" badge="Facebook & Instagram">
        <MetricsGrid metrics={data.meta.metrics} />
        <div className="border-t border-zinc-800 pt-4">
          <PlatformChart data={data.meta.dailyData} />
        </div>
        <div className="border-t border-zinc-800 pt-4">
          <TopCreatives creatives={data.meta.topCreatives} />
        </div>
        <div className="border-t border-zinc-800 pt-4">
          <CampaignsList campaigns={data.meta.campaigns} />
        </div>
      </SectionBlock>

      {/* Bloco 03 - Google Ads */}
      <SectionBlock title="Google Ads" badge="Search & Shopping">
        <MetricsGrid metrics={data.google.metrics} />
        <div className="border-t border-zinc-800 pt-4">
          <PlatformChart data={data.google.dailyData} />
        </div>
        <div className="border-t border-zinc-800 pt-4">
          <TopCreatives creatives={data.google.topCreatives} />
        </div>
        <div className="border-t border-zinc-800 pt-4">
          <CampaignsList campaigns={data.google.campaigns} />
        </div>
      </SectionBlock>

      {/* Bloco 04 - Materiais em Produção */}
      <MateriaisBlock materiais={data.materiais} />

      {/* Bloco 05 - Resumo Operacional */}
      <OperacionalBlock data={data.operacional} />
    </div>
  );
}

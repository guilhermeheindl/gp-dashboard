"use client";

import { clients, Client } from "@/app/data/mock";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  selectedId: string;
  onSelect: (id: string) => void;
  collapsed: boolean;
  onToggle: () => void;
};

const statusColor: Record<Client["status"], string> = {
  ativo: "bg-emerald-500",
  pausado: "bg-yellow-400",
  em_revisao: "bg-blue-400",
};

export default function Sidebar({ selectedId, onSelect, collapsed, onToggle }: Props) {
  return (
    <aside
      className={clsx(
        "min-h-screen bg-zinc-900 border-r border-zinc-800 flex flex-col transition-all duration-300 shrink-0",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className={clsx("flex items-center border-b border-zinc-800 h-16 shrink-0", collapsed ? "justify-center px-0" : "px-5 justify-between")}>
        {!collapsed && (
          <div>
            <span className="text-white font-bold text-lg tracking-tight">GP Dashboard</span>
            <p className="text-zinc-500 text-xs">Gestão de Projetos</p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors shrink-0"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Clients */}
      <div className="flex-1 overflow-y-auto py-3">
        {!collapsed && (
          <p className="px-5 text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-2">
            Clientes ({clients.length})
          </p>
        )}
        {clients.map((client) => (
          <button
            key={client.id}
            onClick={() => onSelect(client.id)}
            title={collapsed ? client.name : undefined}
            className={clsx(
              "w-full flex items-center gap-3 text-left transition-colors",
              collapsed ? "justify-center px-0 py-3" : "px-4 py-2.5",
              selectedId === client.id
                ? "bg-zinc-800 text-white"
                : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
            )}
          >
            <div className="relative w-8 h-8 rounded-lg bg-zinc-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
              {client.logo}
              {collapsed && (
                <span className={clsx("absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-zinc-900", statusColor[client.status])} />
              )}
            </div>
            {!collapsed && (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{client.name}</p>
                  <p className="text-xs text-zinc-500 truncate">{client.segment}</p>
                </div>
                <span className={clsx("w-2 h-2 rounded-full shrink-0", statusColor[client.status])} />
              </>
            )}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className={clsx("border-t border-zinc-800 py-4", collapsed ? "flex justify-center px-0" : "px-5")}>
        <div className={clsx("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
            GH
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm text-white font-medium">Guilherme H.</p>
              <p className="text-xs text-zinc-500">Gestor de Projetos</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ClientDashboard from "./components/ClientDashboard";

export default function Home() {
  const [selectedClient, setSelectedClient] = useState("3");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950">
      <Sidebar
        selectedId={selectedClient}
        onSelect={setSelectedClient}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />
      <ClientDashboard clientId={selectedClient} />
    </div>
  );
}

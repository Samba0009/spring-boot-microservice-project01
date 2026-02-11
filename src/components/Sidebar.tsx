import React from "react";
import { cn } from "../utils/cn";
import type { ServiceInfo, ServiceStatus } from "../App";

interface SidebarProps {
  services: ServiceInfo[];
  selectedService: string | null;
  onSelectService: (id: string) => void;
  isOpen: boolean;
}

const statusColors: Record<ServiceStatus, string> = {
  UP: "bg-emerald-500",
  DOWN: "bg-red-500",
  DEGRADED: "bg-amber-500",
  UNKNOWN: "bg-slate-500"
};

const serviceIcons: Record<string, React.ReactNode> = {
  eureka: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  gateway: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  user: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  order: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  product: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  config: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
};

export function Sidebar({ services, selectedService, onSelectService, isOpen }: SidebarProps) {
  const upCount = services.filter(s => s.status === "UP").length;
  const downCount = services.filter(s => s.status === "DOWN").length;
  const degradedCount = services.filter(s => s.status === "DEGRADED").length;

  return (
    <aside className={cn(
      "fixed left-0 top-20 bottom-0 bg-slate-800/50 backdrop-blur-sm border-r border-slate-700/50 transition-all duration-300 z-40",
      isOpen ? "w-64" : "w-16"
    )}>
      <div className="flex flex-col h-full">
        {/* Status Summary */}
        <div className={cn(
          "p-4 border-b border-slate-700/50",
          !isOpen && "flex flex-col items-center gap-2"
        )}>
          {isOpen ? (
            <>
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Service Health</h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Healthy
                  </span>
                  <span className="text-sm font-semibold text-emerald-400">{upCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    Degraded
                  </span>
                  <span className="text-sm font-semibold text-amber-400">{degradedCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Down
                  </span>
                  <span className="text-sm font-semibold text-red-400">{downCount}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-emerald-400">{upCount}</span>
                <span className="text-xs text-slate-500">UP</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-amber-400">{degradedCount}</span>
                <span className="text-xs text-slate-500">WARN</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-red-400">{downCount}</span>
                <span className="text-xs text-slate-500">DOWN</span>
              </div>
            </div>
          )}
        </div>

        {/* Services List */}
        <div className="flex-1 overflow-y-auto p-2">
          <h3 className={cn(
            "text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2",
            !isOpen && "text-center mb-2"
          )}>
            {isOpen ? "Registered Services" : "Services"}
          </h3>
          <ul className="space-y-1">
            {services.map((service) => (
              <li key={service.id}>
                <button
                  onClick={() => onSelectService(service.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                    selectedService === service.id
                      ? "bg-blue-600/20 border border-blue-500/30"
                      : "hover:bg-slate-700/50 border border-transparent",
                    !isOpen && "justify-center"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg",
                    service.status === "UP" && "bg-emerald-500/10 text-emerald-400",
                    service.status === "DOWN" && "bg-red-500/10 text-red-400",
                    service.status === "DEGRADED" && "bg-amber-500/10 text-amber-400",
                    service.status === "UNKNOWN" && "bg-slate-500/10 text-slate-400"
                  )}>
                    {serviceIcons[service.type]}
                  </div>
                  {isOpen && (
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-white truncate">{service.name}</p>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          statusColors[service.status]
                        )}></span>
                        <span className="text-xs text-slate-400">:{service.port}</span>
                      </div>
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Actions */}
        {isOpen && (
          <div className="p-4 border-t border-slate-700/50">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-sm transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Restart All
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-sm transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Logs
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

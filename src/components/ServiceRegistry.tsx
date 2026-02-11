import { cn } from "../utils/cn";
import type { ServiceInfo, ServiceStatus } from "../App";

interface ServiceRegistryProps {
  services: ServiceInfo[];
}

const statusColors: Record<ServiceStatus, { bg: string; text: string; border: string }> = {
  UP: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" },
  DOWN: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20" },
  DEGRADED: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
  UNKNOWN: { bg: "bg-slate-500/10", text: "text-slate-400", border: "border-slate-500/20" }
};

export function ServiceRegistry({ services }: ServiceRegistryProps) {
  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Service Registry</h2>
              <p className="text-sm text-slate-400">Eureka Server • localhost:8761</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-sm font-medium rounded-lg border border-emerald-500/20">
              {services.length} Services
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Service</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Instance ID</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Port</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Uptime</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Heartbeat</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-4">Version</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        statusColors[service.status].bg
                      )}>
                        <svg className={cn("w-4 h-4", statusColors[service.status].text)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                        </svg>
                      </div>
                      <span className="font-medium text-white">{service.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-300 font-mono">{service.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
                      statusColors[service.status].bg,
                      statusColors[service.status].text,
                      statusColors[service.status].border
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", 
                        service.status === "UP" && "bg-emerald-400",
                        service.status === "DOWN" && "bg-red-400",
                        service.status === "DEGRADED" && "bg-amber-400",
                        service.status === "UNKNOWN" && "bg-slate-400"
                      )}></span>
                      {service.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-300 font-mono">:{service.port}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-300">{service.uptime}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-400">{service.lastHeartbeat}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-300 font-mono">v{service.version}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registry Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Registry Configuration
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <span className="text-sm text-slate-400">Renewal Interval</span>
              <span className="text-sm text-white font-mono">30s</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <span className="text-sm text-slate-400">Eviction Interval</span>
              <span className="text-sm text-white font-mono">60s</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <span className="text-sm text-slate-400">Expected Renewals</span>
              <span className="text-sm text-white font-mono">2</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-slate-400">Replication</span>
              <span className="text-sm text-emerald-400">Enabled</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Registration Metrics
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <span className="text-sm text-slate-400">Total Registrations</span>
              <span className="text-sm text-white font-semibold">{services.length}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <span className="text-sm text-slate-400">Active Instances</span>
              <span className="text-sm text-emerald-400 font-semibold">
                {services.filter(s => s.status === "UP").length}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <span className="text-sm text-slate-400">Avg Response Time</span>
              <span className="text-sm text-white font-mono">45ms</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-slate-400">Cache Hit Ratio</span>
              <span className="text-sm text-cyan-400 font-mono">94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

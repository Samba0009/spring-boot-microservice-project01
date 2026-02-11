import { useState } from "react";
import { cn } from "../utils/cn";
import type { ServiceInfo } from "../App";

interface ApiGatewayProps {
  service: ServiceInfo;
  onRestart: (id: string) => void;
}

export function ApiGateway({ service, onRestart }: ApiGatewayProps) {
  const [isRestarting, setIsRestarting] = useState(false);

  const handleRestart = () => {
    setIsRestarting(true);
    onRestart(service.id);
    setTimeout(() => setIsRestarting(false), 2000);
  };

  const routes = [
    { path: "/api/users/**", service: "user-service", status: "active" },
    { path: "/api/products/**", service: "product-service", status: "active" },
    { path: "/api/orders/**", service: "order-service", status: "degraded" },
    { path: "/api/auth/**", service: "user-service", status: "active" },
    { path: "/actuator/**", service: "gateway", status: "active" }
  ];

  return (
    <div className="space-y-6">
      {/* Service Overview */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={cn(
              "p-4 rounded-2xl",
              service.status === "UP" && "bg-gradient-to-br from-emerald-500/20 to-emerald-600/10",
              service.status === "DEGRADED" && "bg-gradient-to-br from-amber-500/20 to-amber-600/10",
              service.status === "DOWN" && "bg-gradient-to-br from-red-500/20 to-red-600/10"
            )}>
              <svg className={cn(
                "w-8 h-8",
                service.status === "UP" && "text-emerald-400",
                service.status === "DEGRADED" && "text-amber-400",
                service.status === "DOWN" && "text-red-400"
              )} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{service.name}</h2>
              <p className="text-slate-400">Central entry point for all microservices</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleRestart}
              disabled={isRestarting}
              className={cn(
                "px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2",
                isRestarting
                  ? "bg-slate-600 text-slate-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
              )}
            >
              {isRestarting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Restarting...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Restart
                </>
              )}
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Requests/min</p>
            <p className="text-2xl font-bold text-white">{service.requestsPerMin.toLocaleString()}</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Error Rate</p>
            <p className={cn(
              "text-2xl font-bold",
              service.errorRate < 1 ? "text-emerald-400" : service.errorRate < 5 ? "text-amber-400" : "text-red-400"
            )}>{service.errorRate}%</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">CPU Usage</p>
            <p className="text-2xl font-bold text-white">{service.cpuUsage}%</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Memory</p>
            <p className="text-2xl font-bold text-white">{service.memoryUsage}%</p>
          </div>
        </div>
      </div>

      {/* Routes Configuration */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            Route Configuration
          </h3>
          <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
            Add Route
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Path Pattern</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Target Service</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {routes.map((route, index) => (
                <tr key={index} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm text-cyan-300 font-mono">{route.path}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-white">{route.service}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium",
                      route.status === "active" && "bg-emerald-500/10 text-emerald-400",
                      route.status === "degraded" && "bg-amber-500/10 text-amber-400",
                      route.status === "down" && "bg-red-500/10 text-red-400"
                    )}>
                      {route.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Filters & Circuit Breaker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Request Filters
          </h3>
          <div className="space-y-3">
            {["AddRequestHeader", "RemoveRequestHeader", "AddResponseHeader", "StripPrefix"].map((filter) => (
              <div key={filter} className="flex items-center justify-between py-2 px-3 bg-slate-900/50 rounded-lg">
                <span className="text-sm text-slate-300">{filter}</span>
                <span className="w-10 h-5 bg-emerald-500 rounded-full relative cursor-pointer">
                  <span className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform"></span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Circuit Breaker
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 px-3 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Failure Threshold</span>
              <span className="text-sm text-white font-mono">50%</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Timeout Duration</span>
              <span className="text-sm text-white font-mono">3s</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Wait Duration</span>
              <span className="text-sm text-white font-mono">10s</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Request Volume</span>
              <span className="text-sm text-white font-mono">20</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

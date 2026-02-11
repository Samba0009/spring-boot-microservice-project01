import { useState } from "react";
import { cn } from "../utils/cn";
import type { ServiceInfo } from "../App";

interface UserServiceProps {
  service: ServiceInfo;
  onRestart: (id: string) => void;
}

export function UserService({ service, onRestart }: UserServiceProps) {
  const [isRestarting, setIsRestarting] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "endpoints" | "database">("overview");

  const handleRestart = () => {
    setIsRestarting(true);
    onRestart(service.id);
    setTimeout(() => setIsRestarting(false), 2000);
  };

  const endpoints = [
    { method: "GET", path: "/api/v1/users", description: "Get all users", avgResponse: "45ms" },
    { method: "GET", path: "/api/v1/users/{id}", description: "Get user by ID", avgResponse: "12ms" },
    { method: "POST", path: "/api/v1/users", description: "Create new user", avgResponse: "89ms" },
    { method: "PUT", path: "/api/v1/users/{id}", description: "Update user", avgResponse: "67ms" },
    { method: "DELETE", path: "/api/v1/users/{id}", description: "Delete user", avgResponse: "23ms" },
    { method: "POST", path: "/api/v1/auth/login", description: "User login", avgResponse: "156ms" },
    { method: "POST", path: "/api/v1/auth/register", description: "User registration", avgResponse: "234ms" },
    { method: "POST", path: "/api/v1/auth/refresh", description: "Refresh token", avgResponse: "34ms" }
  ];

  const methodColors: Record<string, string> = {
    GET: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    POST: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    PUT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    DELETE: "bg-red-500/10 text-red-400 border-red-500/20",
    PATCH: "bg-purple-500/10 text-purple-400 border-purple-500/20"
  };

  return (
    <div className="space-y-6">
      {/* Service Overview */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10">
              <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{service.name}</h2>
              <p className="text-slate-400">User authentication and management</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl font-medium bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 transition-all">
              View Logs
            </button>
            <button
              onClick={handleRestart}
              disabled={isRestarting}
              className={cn(
                "px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2",
                isRestarting ? "bg-slate-600 text-slate-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 text-white"
              )}
            >
              {isRestarting ? "Restarting..." : "Restart"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Active Users</p>
            <p className="text-2xl font-bold text-white">12,458</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Requests/min</p>
            <p className="text-2xl font-bold text-white">{service.requestsPerMin}</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Avg Response</p>
            <p className="text-2xl font-bold text-white">45ms</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">DB Connections</p>
            <p className="text-2xl font-bold text-white">8/20</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["overview", "endpoints", "database"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 rounded-lg font-medium transition-all",
              activeTab === tab
                ? "bg-blue-600 text-white"
                : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
            )}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Authentication Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Successful Logins (24h)</span>
                <span className="text-sm font-semibold text-emerald-400">8,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Failed Logins (24h)</span>
                <span className="text-sm font-semibold text-red-400">156</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Token Refreshes (24h)</span>
                <span className="text-sm font-semibold text-blue-400">3,892</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">New Registrations (24h)</span>
                <span className="text-sm font-semibold text-purple-400">234</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Role Distribution</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">Admin</span>
                  <span className="text-sm text-white">45</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: "0.4%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">Manager</span>
                  <span className="text-sm text-white">234</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: "2%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">User</span>
                  <span className="text-sm text-white">11,892</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "95%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-400">Guest</span>
                  <span className="text-sm text-white">287</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full" style={{ width: "2.3%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Security Alerts</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-lg">
                <span className="text-red-400">🔴</span>
                <div>
                  <p className="text-sm text-white">Multiple failed login attempts</p>
                  <p className="text-xs text-slate-400">2 minutes ago • IP: 192.168.1.xxx</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-amber-500/5 border border-amber-500/10 rounded-lg">
                <span className="text-amber-400">🟡</span>
                <div>
                  <p className="text-sm text-white">Unusual token refresh pattern</p>
                  <p className="text-xs text-slate-400">15 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">
                <span className="text-emerald-400">🟢</span>
                <div>
                  <p className="text-sm text-white">New device authorized</p>
                  <p className="text-xs text-slate-400">1 hour ago • Chrome / macOS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "endpoints" && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/50">
            <h3 className="text-lg font-semibold text-white">API Endpoints</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Method</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Path</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Description</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Avg Response</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Hits (24h)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {endpoints.map((endpoint, index) => (
                  <tr key={index} className="hover:bg-slate-700/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex px-2 py-1 rounded text-xs font-medium border",
                        methodColors[endpoint.method]
                      )}>
                        {endpoint.method}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-cyan-300 font-mono">{endpoint.path}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-300">{endpoint.description}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-400">{endpoint.avgResponse}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-white">{(Math.random() * 10000).toFixed(0)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "database" && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Database Connection Pool</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
              <p className="text-sm text-slate-400 mb-1">Active Connections</p>
              <p className="text-2xl font-bold text-emerald-400">8</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
              <p className="text-sm text-slate-400 mb-1">Idle Connections</p>
              <p className="text-2xl font-bold text-white">12</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
              <p className="text-sm text-slate-400 mb-1">Max Pool Size</p>
              <p className="text-2xl font-bold text-white">20</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
              <p className="text-sm text-slate-400 mb-1">Waiting Threads</p>
              <p className="text-2xl font-bold text-amber-400">2</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 px-4 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Database</span>
              <span className="text-sm text-white font-mono">jdbc:postgresql://db:5432/users</span>
            </div>
            <div className="flex justify-between items-center py-2 px-4 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Driver</span>
              <span className="text-sm text-white font-mono">org.postgresql.Driver</span>
            </div>
            <div className="flex justify-between items-center py-2 px-4 bg-slate-900/50 rounded-lg">
              <span className="text-sm text-slate-300">Hikari Pool Name</span>
              <span className="text-sm text-white font-mono">UserServiceHikariPool</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

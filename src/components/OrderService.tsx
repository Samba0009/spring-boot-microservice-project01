import { useState } from "react";
import { cn } from "../utils/cn";
import type { ServiceInfo, ServiceStatus } from "../App";

interface OrderServiceProps {
  service: ServiceInfo;
  onRestart: (id: string) => void;
  onUpdateStatus: (id: string, status: ServiceStatus) => void;
}

export function OrderService({ service, onRestart, onUpdateStatus }: OrderServiceProps) {
  const [isRestarting, setIsRestarting] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "health">("overview");

  const handleRestart = () => {
    setIsRestarting(true);
    onRestart(service.id);
    setTimeout(() => setIsRestarting(false), 2000);
  };

  const recentOrders = [
    { id: "ORD-7823", customer: "John Doe", amount: 129.99, status: "completed", timestamp: "2 min ago" },
    { id: "ORD-7822", customer: "Jane Smith", amount: 89.50, status: "processing", timestamp: "5 min ago" },
    { id: "ORD-7821", customer: "Bob Wilson", amount: 245.00, status: "pending", timestamp: "8 min ago" },
    { id: "ORD-7820", customer: "Alice Brown", amount: 67.25, status: "completed", timestamp: "12 min ago" },
    { id: "ORD-7819", customer: "Charlie Davis", amount: 189.99, status: "cancelled", timestamp: "15 min ago" }
  ];

  const statusColors: Record<string, string> = {
    completed: "bg-emerald-500/10 text-emerald-400",
    processing: "bg-blue-500/10 text-blue-400",
    pending: "bg-amber-500/10 text-amber-400",
    cancelled: "bg-red-500/10 text-red-400"
  };

  return (
    <div className="space-y-6">
      {/* Service Overview with Alert */}
      <div className={cn(
        "rounded-2xl border p-6 transition-all",
        service.status === "DEGRADED" 
          ? "bg-amber-500/5 border-amber-500/20" 
          : service.status === "DOWN"
          ? "bg-red-500/5 border-red-500/20"
          : "bg-slate-800/50 border-slate-700/50"
      )}>
        {service.status === "DEGRADED" && (
          <div className="mb-4 flex items-center gap-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="text-sm font-medium text-amber-400">Service Degraded</p>
              <p className="text-xs text-amber-300/70">High error rate detected. Some orders may be experiencing delays.</p>
            </div>
            <button 
              onClick={() => onUpdateStatus(service.id, "UP")}
              className="ml-auto px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-xs font-medium rounded-lg transition-colors"
            >
              Dismiss Alert
            </button>
          </div>
        )}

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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{service.name}</h2>
              <p className="text-slate-400">Order processing and payment handling</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onUpdateStatus(service.id, "UP")}
              className="px-4 py-2 rounded-xl font-medium bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 transition-all"
            >
              Force Healthy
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

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Total Orders (24h)</p>
            <p className="text-2xl font-bold text-white">1,247</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Pending</p>
            <p className="text-2xl font-bold text-amber-400">23</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Processing</p>
            <p className="text-2xl font-bold text-blue-400">8</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Error Rate</p>
            <p className="text-2xl font-bold text-red-400">{service.errorRate}%</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Revenue (24h)</p>
            <p className="text-2xl font-bold text-emerald-400">$45.2K</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["overview", "orders", "health"] as const).map((tab) => (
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Order Status Distribution</h3>
            <div className="space-y-4">
              {[
                { status: "Completed", count: 1089, percentage: 87.3, color: "bg-emerald-500" },
                { status: "Processing", count: 67, percentage: 5.4, color: "bg-blue-500" },
                { status: "Pending", count: 52, percentage: 4.2, color: "bg-amber-500" },
                { status: "Cancelled", count: 39, percentage: 3.1, color: "bg-red-500" }
              ].map((item) => (
                <div key={item.status}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-slate-400">{item.status}</span>
                    <span className="text-sm font-medium text-white">{item.count} ({item.percentage}%)</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Hourly Orders (Last 24h)</h3>
            <div className="flex items-end gap-1 h-40">
              {Array.from({ length: 24 }, (_, i) => {
                const height = Math.random() * 80 + 20;
                const isPeak = i >= 9 && i <= 18;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div 
                      className={cn(
                        "w-full rounded-t transition-all",
                        isPeak ? "bg-gradient-to-t from-blue-600 to-blue-400" : "bg-slate-600"
                      )}
                      style={{ height: `${height}%` }}
                    ></div>
                    {i % 6 === 0 && (
                      <span className="text-xs text-slate-500">{i}:00</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Recent Orders</h3>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Search orders..."
                className="bg-slate-900/50 border border-slate-600/50 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Order ID</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Customer</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-700/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm text-cyan-300 font-mono">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-white">{order.customer}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-white font-mono">${order.amount.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex px-2 py-1 rounded text-xs font-medium",
                        statusColors[order.status]
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-400">{order.timestamp}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "health" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Component Health</h3>
              <div className="space-y-3">
                {[
                  { component: "Database Connection", status: "UP" },
                  { component: "Message Queue", status: "UP" },
                  { component: "Payment Gateway", status: "DEGRADED" },
                  { component: "Email Service", status: "UP" },
                  { component: "Inventory Service", status: "UP" }
                ].map((item) => (
                  <div key={item.component} className="flex items-center justify-between py-2 px-3 bg-slate-900/50 rounded-lg">
                    <span className="text-sm text-slate-300">{item.component}</span>
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded",
                      item.status === "UP" && "bg-emerald-500/10 text-emerald-400",
                      item.status === "DEGRADED" && "bg-amber-500/10 text-amber-400",
                      item.status === "DOWN" && "bg-red-500/10 text-red-400"
                    )}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Errors</h3>
              <div className="space-y-3">
                {[
                  { error: "Payment timeout - Stripe API", count: 12, time: "10 min ago" },
                  { error: "Database connection pool exhausted", count: 5, time: "25 min ago" },
                  { error: "Order validation failed", count: 3, time: "1 hour ago" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-2 px-3 bg-slate-900/50 rounded-lg">
                    <div>
                      <p className="text-sm text-white">{item.error}</p>
                      <p className="text-xs text-slate-500">{item.time}</p>
                    </div>
                    <span className="text-sm font-medium text-red-400">{item.count}x</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

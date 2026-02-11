import { cn } from "../utils/cn";
import type { ServiceInfo } from "../App";

interface ServiceMetricsProps {
  service: ServiceInfo;
}

export function ServiceMetrics({ service }: ServiceMetricsProps) {
  const responseTimeData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.floor(Math.random() * 50 + 20)
  }));

  const requestData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.floor(Math.random() * 500 + 100)
  }));

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/10">
            <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Service Metrics</h2>
            <p className="text-slate-400">Real-time performance monitoring for {service.name}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-400">Avg Response Time</span>
            <span className="p-2 rounded-lg bg-blue-500/10">
              <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
          </div>
          <p className="text-3xl font-bold text-white">45ms</p>
          <p className="text-sm text-emerald-400 mt-2">↓ 12% from yesterday</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-400">Throughput</span>
            <span className="p-2 rounded-lg bg-purple-500/10">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
          </div>
          <p className="text-3xl font-bold text-white">1.2K/s</p>
          <p className="text-sm text-emerald-400 mt-2">↑ 8% from yesterday</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-400">Error Rate</span>
            <span className="p-2 rounded-lg bg-amber-500/10">
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </span>
          </div>
          <p className="text-3xl font-bold text-white">0.08%</p>
          <p className="text-sm text-emerald-400 mt-2">↓ 0.02% from yesterday</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-400">Availability</span>
            <span className="p-2 rounded-lg bg-emerald-500/10">
              <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
          </div>
          <p className="text-3xl font-bold text-emerald-400">99.98%</p>
          <p className="text-sm text-slate-400 mt-2">Last 30 days</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Response Time (24h)</h3>
          <div className="h-64 flex items-end gap-1">
            {responseTimeData.map((point, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t transition-all hover:from-blue-500 hover:to-blue-300"
                  style={{ height: `${(point.value / 100) * 100}%` }}
                  title={`${point.time}: ${point.value}ms`}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>00:00</span>
            <span>12:00</span>
            <span>23:59</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Request Volume (24h)</h3>
          <div className="h-64 flex items-end gap-1">
            {requestData.map((point, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t transition-all hover:from-purple-500 hover:to-purple-300"
                  style={{ height: `${(point.value / 800) * 100}%` }}
                  title={`${point.time}: ${point.value} requests`}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>00:00</span>
            <span>12:00</span>
            <span>23:59</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Resource Utilization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-400">CPU Usage</span>
              <span className="text-sm font-medium text-white">{service.cpuUsage}%</span>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full transition-all",
                  service.cpuUsage < 50 ? "bg-emerald-500" : service.cpuUsage < 80 ? "bg-amber-500" : "bg-red-500"
                )}
                style={{ width: `${service.cpuUsage}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-500">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-400">Memory Usage</span>
              <span className="text-sm font-medium text-white">{service.memoryUsage}%</span>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full transition-all",
                  service.memoryUsage < 60 ? "bg-blue-500" : service.memoryUsage < 80 ? "bg-amber-500" : "bg-red-500"
                )}
                style={{ width: `${service.memoryUsage}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-500">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-400">Disk I/O</span>
              <span className="text-sm font-medium text-white">23.4 MB/s</span>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-500 rounded-full" style={{ width: "35%" }}></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-500">
              <span>0</span>
              <span>50 MB/s</span>
              <span>100 MB/s</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-400">Network I/O</span>
              <span className="text-sm font-medium text-white">1.2 GB/s</span>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-pink-500 rounded-full" style={{ width: "48%" }}></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-500">
              <span>0</span>
              <span>1.5 GB/s</span>
              <span>3 GB/s</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">JVM Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Heap Memory Used</p>
            <p className="text-xl font-bold text-white">256 MB</p>
            <p className="text-xs text-slate-500">of 512 MB</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Thread Count</p>
            <p className="text-xl font-bold text-white">42</p>
            <p className="text-xs text-slate-500">peak: 67</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">GC Count</p>
            <p className="text-xl font-bold text-white">1,234</p>
            <p className="text-xs text-slate-500">last hour</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">GC Time</p>
            <p className="text-xl font-bold text-white">12.3s</p>
            <p className="text-xs text-slate-500">total last hour</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Response Time Percentiles</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 text-center">
            <p className="text-xs text-slate-400 mb-1">Median</p>
            <p className="text-2xl font-bold text-white">32ms</p>
            <p className="text-xs text-slate-500 mt-1">p50</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 text-center">
            <p className="text-xs text-slate-400 mb-1">90th</p>
            <p className="text-2xl font-bold text-white">58ms</p>
            <p className="text-xs text-slate-500 mt-1">p90</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 text-center">
            <p className="text-xs text-slate-400 mb-1">95th</p>
            <p className="text-2xl font-bold text-white">89ms</p>
            <p className="text-xs text-slate-500 mt-1">p95</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 text-center">
            <p className="text-xs text-slate-400 mb-1">99th</p>
            <p className="text-2xl font-bold text-white">156ms</p>
            <p className="text-xs text-slate-500 mt-1">p99</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 text-center">
            <p className="text-xs text-slate-400 mb-1">99.9th</p>
            <p className="text-2xl font-bold text-white">234ms</p>
            <p className="text-xs text-slate-500 mt-1">p99.9</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { cn } from "../utils/cn";
import type { ServiceInfo } from "../App";

interface ProductServiceProps {
  service: ServiceInfo;
  onRestart: (id: string) => void;
}

export function ProductService({ service, onRestart }: ProductServiceProps) {
  const [isRestarting, setIsRestarting] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "inventory">("overview");

  const handleRestart = () => {
    setIsRestarting(true);
    onRestart(service.id);
    setTimeout(() => setIsRestarting(false), 2000);
  };

  const topProducts = [
    { id: "PRD-001", name: "Wireless Headphones", category: "Electronics", stock: 234, price: 79.99, sales: 1247 },
    { id: "PRD-002", name: "Smart Watch Pro", category: "Electronics", stock: 89, price: 299.99, sales: 892 },
    { id: "PRD-003", name: "Running Shoes", category: "Sports", stock: 456, price: 129.99, sales: 756 },
    { id: "PRD-004", name: "Coffee Maker Deluxe", category: "Home", stock: 123, price: 89.99, sales: 634 },
    { id: "PRD-005", name: "Yoga Mat Premium", category: "Sports", stock: 312, price: 49.99, sales: 589 }
  ];

  const categories = [
    { name: "Electronics", count: 1234, revenue: 234500 },
    { name: "Clothing", count: 2456, revenue: 156200 },
    { name: "Home & Garden", count: 987, revenue: 98200 },
    { name: "Sports", count: 756, revenue: 67800 },
    { name: "Books", count: 3456, revenue: 34500 }
  ];

  return (
    <div className="space-y-6">
      {/* Service Overview */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/10">
              <svg className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{service.name}</h2>
              <p className="text-slate-400">Product catalog and inventory management</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl font-medium bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25 transition-all">
              Add Product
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
            <p className="text-sm text-slate-400 mb-1">Total Products</p>
            <p className="text-2xl font-bold text-white">8,889</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Categories</p>
            <p className="text-2xl font-bold text-white">24</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Low Stock Items</p>
            <p className="text-2xl font-bold text-amber-400">45</p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Out of Stock</p>
            <p className="text-2xl font-bold text-red-400">12</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["overview", "products", "inventory"] as const).map((tab) => (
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
            <h3 className="text-lg font-semibold text-white mb-4">Top Selling Products</h3>
            <div className="space-y-3">
              {topProducts.map((product, index) => (
                <div key={product.id} className="flex items-center gap-4 p-3 bg-slate-900/50 rounded-xl">
                  <span className="text-lg font-bold text-slate-500 w-6">#{index + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{product.name}</p>
                    <p className="text-xs text-slate-400">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-emerald-400">{product.sales.toLocaleString()} sold</p>
                    <p className="text-xs text-slate-400">Stock: {product.stock}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Revenue by Category</h3>
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-slate-400">{category.name}</span>
                    <span className="text-sm font-medium text-white">${category.revenue.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full" 
                      style={{ width: `${(category.revenue / 250000) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "products" && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Product Catalog</h3>
            <div className="flex gap-2">
              <select className="bg-slate-900/50 border border-slate-600/50 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Clothing</option>
                <option>Sports</option>
              </select>
              <input 
                type="text" 
                placeholder="Search products..."
                className="bg-slate-900/50 border border-slate-600/50 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Product ID</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Name</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Category</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Price</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Stock</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {topProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-700/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm text-purple-300 font-mono">{product.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-white">{product.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-400">{product.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-white font-mono">${product.price}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-sm font-medium",
                        product.stock < 100 ? "text-red-400" : product.stock < 200 ? "text-amber-400" : "text-emerald-400"
                      )}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex px-2 py-1 rounded text-xs font-medium",
                        product.stock < 100 ? "bg-red-500/10 text-red-400" : "bg-emerald-500/10 text-emerald-400"
                      )}>
                        {product.stock < 100 ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "inventory" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Inventory Alerts</h3>
            <div className="space-y-3">
              {[
                { product: "Wireless Headphones", current: 12, min: 50, status: "critical" },
                { product: "Smart Watch Pro", current: 34, min: 50, status: "warning" },
                { product: "Running Shoes", current: 89, min: 100, status: "warning" },
                { product: "Coffee Maker", current: 0, min: 25, status: "critical" }
              ].map((item, index) => (
                <div key={index} className={cn(
                  "flex items-center gap-4 p-3 rounded-xl",
                  item.status === "critical" ? "bg-red-500/5 border border-red-500/10" : "bg-amber-500/5 border border-amber-500/10"
                )}>
                  <span className={cn(
                    "text-xl",
                    item.status === "critical" ? "text-red-400" : "text-amber-400"
                  )}>
                    {item.status === "critical" ? "🔴" : "🟡"}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{item.product}</p>
                    <p className="text-xs text-slate-400">Current: {item.current} / Min: {item.min}</p>
                  </div>
                  <button className={cn(
                    "px-3 py-1 rounded-lg text-xs font-medium",
                    item.status === "critical" 
                      ? "bg-red-500/20 hover:bg-red-500/30 text-red-400" 
                      : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-400"
                  )}>
                    Reorder
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Inventory Summary</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                  <p className="text-sm text-slate-400 mb-1">Total SKUs</p>
                  <p className="text-2xl font-bold text-white">8,889</p>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                  <p className="text-sm text-slate-400 mb-1">Total Value</p>
                  <p className="text-2xl font-bold text-emerald-400">$2.4M</p>
                </div>
              </div>
              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                <p className="text-sm text-purple-300 mb-2">Inventory Turnover</p>
                <p className="text-3xl font-bold text-white">4.2x</p>
                <p className="text-xs text-slate-400">Monthly average</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

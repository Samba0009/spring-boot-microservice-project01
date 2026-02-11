import { useState } from "react";
import { cn } from "./utils/cn";
import { ServiceRegistry } from "./components/ServiceRegistry";
import { ApiGateway } from "./components/ApiGateway";
import { UserService } from "./components/UserService";
import { OrderService } from "./components/OrderService";
import { ProductService } from "./components/ProductService";
import { ServiceMetrics } from "./components/ServiceMetrics";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";

export type ServiceStatus = "UP" | "DOWN" | "DEGRADED" | "UNKNOWN";
export type ServiceType = "eureka" | "gateway" | "user" | "order" | "product" | "config";

export interface ServiceInfo {
  id: string;
  name: string;
  type: ServiceType;
  status: ServiceStatus;
  port: number;
  uptime: string;
  requestsPerMin: number;
  errorRate: number;
  cpuUsage: number;
  memoryUsage: number;
  version: string;
  lastHeartbeat: string;
  endpoints: string[];
}

const initialServices: ServiceInfo[] = [
  {
    id: "eureka-001",
    name: "Service Registry (Eureka)",
    type: "eureka",
    status: "UP",
    port: 8761,
    uptime: "15d 7h 23m",
    requestsPerMin: 245,
    errorRate: 0.0,
    cpuUsage: 12.3,
    memoryUsage: 34.5,
    version: "3.0.1",
    lastHeartbeat: "2s ago",
    endpoints: ["/eureka/home", "/eureka/apps", "/eureka/apps/{id}"]
  },
  {
    id: "gateway-001",
    name: "API Gateway",
    type: "gateway",
    status: "UP",
    port: 8080,
    uptime: "15d 7h 20m",
    requestsPerMin: 1850,
    errorRate: 0.12,
    cpuUsage: 28.7,
    memoryUsage: 45.2,
    version: "3.0.2",
    lastHeartbeat: "1s ago",
    endpoints: ["/api/users/**", "/api/products/**", "/api/orders/**", "/actuator/**"]
  },
  {
    id: "user-001",
    name: "User Service",
    type: "user",
    status: "UP",
    port: 8081,
    uptime: "15d 7h 18m",
    requestsPerMin: 420,
    errorRate: 0.05,
    cpuUsage: 18.4,
    memoryUsage: 52.1,
    version: "2.1.0",
    lastHeartbeat: "3s ago",
    endpoints: ["/api/v1/users", "/api/v1/users/{id}", "/api/v1/auth/**"]
  },
  {
    id: "product-001",
    name: "Product Service",
    type: "product",
    status: "UP",
    port: 8082,
    uptime: "15d 7h 15m",
    requestsPerMin: 680,
    errorRate: 0.08,
    cpuUsage: 22.1,
    memoryUsage: 48.9,
    version: "2.0.3",
    lastHeartbeat: "2s ago",
    endpoints: ["/api/v1/products", "/api/v1/products/{id}", "/api/v1/categories"]
  },
  {
    id: "order-001",
    name: "Order Service",
    type: "order",
    status: "DEGRADED",
    port: 8083,
    uptime: "15d 7h 10m",
    requestsPerMin: 350,
    errorRate: 2.3,
    cpuUsage: 45.6,
    memoryUsage: 67.3,
    version: "2.2.1",
    lastHeartbeat: "5s ago",
    endpoints: ["/api/v1/orders", "/api/v1/orders/{id}", "/api/v1/payments"]
  }
];

export function App() {
  const [services, setServices] = useState<ServiceInfo[]>(initialServices);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"registry" | "metrics" | "gateway">("registry");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const updateServiceStatus = (id: string, status: ServiceStatus) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const restartService = (id: string) => {
    setServices(prev => prev.map(s => 
      s.id === id ? { ...s, status: "UNKNOWN" as ServiceStatus, lastHeartbeat: "Restarting..." } : s
    ));
    setTimeout(() => {
      setServices(prev => prev.map(s => 
        s.id === id ? { ...s, status: "UP" as ServiceStatus, lastHeartbeat: "Just now" } : s
      ));
    }, 2000);
  };

  const renderServiceDetail = () => {
    const service = services.find(s => s.id === selectedService);
    if (!service) return null;

    switch (service.type) {
      case "eureka":
        return <ServiceRegistry services={services} />;
      case "gateway":
        return <ApiGateway service={service} onRestart={restartService} />;
      case "user":
        return <UserService service={service} onRestart={restartService} />;
      case "order":
        return <OrderService service={service} onRestart={restartService} onUpdateStatus={updateServiceStatus} />;
      case "product":
        return <ProductService service={service} onRestart={restartService} />;
      default:
        return <ServiceMetrics service={service} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          services={services} 
          selectedService={selectedService}
          onSelectService={setSelectedService}
          isOpen={sidebarOpen}
        />
        
        <main className={cn(
          "flex-1 transition-all duration-300 p-6",
          sidebarOpen ? "ml-64" : "ml-16"
        )}>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white mb-2">
              {selectedService 
                ? services.find(s => s.id === selectedService)?.name 
                : "Service Overview"}
            </h1>
            <p className="text-slate-400">
              {selectedService 
                ? "Service Details & Configuration" 
                : "Monitor and manage your microservices architecture"}
            </p>
          </div>

          {!selectedService && (
            <>
              <div className="flex gap-4 mb-6">
                {(["registry", "metrics", "gateway"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-4 py-2 rounded-lg font-medium transition-all",
                      activeTab === tab
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                        : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                    )}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {activeTab === "registry" && (
                <ServiceRegistry services={services} />
              )}
              {activeTab === "metrics" && (
                <ServiceMetrics service={services[0]} />
              )}
              {activeTab === "gateway" && (
                <ApiGateway service={services.find(s => s.type === "gateway")!} onRestart={restartService} />
              )}
            </>
          )}

          {selectedService && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={() => setSelectedService(null)}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to Overview
                </button>
              </div>
              {renderServiceDetail()}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

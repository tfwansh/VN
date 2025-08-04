import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Wind, BarChart3, Table, AlertTriangle, TrendingUp, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  
  const navItems = [
    { path: "/admin/dashboard", icon: BarChart3, label: "Dashboard", testId: "nav-dashboard" },
    { path: "/admin/districts", icon: Table, label: "Districts", testId: "nav-districts" },
    { path: "/admin/alerts", icon: AlertTriangle, label: "Alert Control", testId: "nav-alerts" },
    { path: "/admin/analytics", icon: TrendingUp, label: "Analytics", testId: "nav-analytics" },
    { path: "/admin/export", icon: Download, label: "Export Data", testId: "nav-export" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Wind className="text-blue-600 dark:text-blue-400" size={32} />
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white" data-testid="sidebar-title">VayuNetra</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Admin Dashboard</p>
            </div>
          </div>
        </div>
        
        <nav className="mt-6">
          {navItems.map((item) => {
            const isActive = location === item.path || (item.path === "/admin/dashboard" && location === "/admin");
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path} data-testid={item.testId}>
                <button className={cn(
                  "w-full text-left px-6 py-3 flex items-center space-x-3 transition-colors",
                  isActive 
                    ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-r-4 border-blue-600 dark:border-blue-400" 
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                )}>
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-64 p-6 border-t border-gray-200 dark:border-gray-700">
          <Link href="/" data-testid="button-switch-mode">
            <Button 
              variant="outline" 
              className="w-full"
            >
              Switch Mode
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}

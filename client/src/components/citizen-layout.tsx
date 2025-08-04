import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Mic, Moon, Home, Map, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CitizenLayoutProps {
  children: ReactNode;
}

export default function CitizenLayout({ children }: CitizenLayoutProps) {
  const [location] = useLocation();
  
  const navItems = [
    { path: "/citizen/home", icon: Home, label: "Home", testId: "nav-home" },
    { path: "/citizen/map", icon: Map, label: "Map", testId: "nav-map" },
    { path: "/citizen/notifications", icon: Bell, label: "Alerts", testId: "nav-notifications" },
    { path: "/citizen/profile", icon: User, label: "Profile", testId: "nav-profile" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-blue-600 dark:bg-blue-700 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="md:hidden" data-testid="button-back">
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500">
                <ArrowLeft size={20} />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold" data-testid="header-title">VayuNetra</h1>
              <p className="text-sm opacity-90">Citizen Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-blue-500 hover:bg-blue-400 p-3 rounded-full text-white"
              data-testid="button-voice-assistant"
            >
              <Mic size={18} />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-blue-500 hover:bg-blue-400 p-3 rounded-full text-white"
              data-testid="button-theme-toggle"
            >
              <Moon size={18} />
            </Button>
            <Link href="/" className="hidden md:block" data-testid="button-switch-mode">
              <Button variant="ghost" size="sm" className="bg-blue-500 hover:bg-blue-400 text-white">
                Switch Mode
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 md:pb-4">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50">
        <div className="flex">
          {navItems.map((item) => {
            const isActive = location === item.path || (item.path === "/citizen/home" && location === "/citizen");
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path} className="flex-1" data-testid={item.testId}>
                <button className={cn(
                  "w-full py-3 px-4 text-center transition-colors",
                  isActive 
                    ? "text-blue-600 dark:text-blue-400" 
                    : "text-gray-600 dark:text-gray-400"
                )}>
                  <Icon className="mx-auto mb-1" size={20} />
                  <p className="text-xs">{item.label}</p>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

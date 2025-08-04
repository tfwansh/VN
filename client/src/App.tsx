import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import ModeSelector from "@/pages/mode-selector";
import CitizenHome from "@/pages/citizen/home";
import CitizenMap from "@/pages/citizen/map";
import CitizenNotifications from "@/pages/citizen/notifications";
import CitizenProfile from "@/pages/citizen/profile";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminDistricts from "@/pages/admin/districts";
import AdminAlerts from "@/pages/admin/alerts";
import AdminAnalytics from "@/pages/admin/analytics";
import AdminExport from "@/pages/admin/export";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ModeSelector} />
      
      {/* Citizen Routes */}
      <Route path="/citizen" component={CitizenHome} />
      <Route path="/citizen/home" component={CitizenHome} />
      <Route path="/citizen/map" component={CitizenMap} />
      <Route path="/citizen/notifications" component={CitizenNotifications} />
      <Route path="/citizen/profile" component={CitizenProfile} />
      
      {/* Admin Routes */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/districts" component={AdminDistricts} />
      <Route path="/admin/alerts" component={AdminAlerts} />
      <Route path="/admin/analytics" component={AdminAnalytics} />
      <Route path="/admin/export" component={AdminExport} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

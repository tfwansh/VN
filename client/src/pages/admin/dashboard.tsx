import { TrendingUp, AlertTriangle, Wind, Radio } from "lucide-react";
import AdminLayout from "@/components/admin-layout";
import { Card, CardContent } from "@/components/ui/card";
import AirQualityMap from "@/components/air-quality-map";
import { Badge } from "@/components/ui/badge";
import { useDistricts, useAlerts } from "@/lib/api";

export default function AdminDashboard() {
  const { data: districts } = useDistricts();
  const { data: recentAlerts } = useAlerts();

  // Mock statistics for demo
  const stats = [
    {
      title: "Total Districts",
      value: districts?.length || 248,
      icon: TrendingUp,
      color: "blue",
      testId: "stat-total-districts"
    },
    {
      title: "Critical Alerts", 
      value: 23,
      icon: AlertTriangle,
      color: "red",
      testId: "stat-critical-alerts"
    },
    {
      title: "Avg AQI",
      value: 156,
      icon: Wind,
      color: "orange", 
      testId: "stat-avg-aqi"
    },
    {
      title: "Active Stations",
      value: 1247,
      icon: Radio,
      color: "green",
      testId: "stat-active-stations"
    },
  ];

  const getStatColor = (color: string) => {
    const colors = {
      blue: "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
      red: "bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400",
      orange: "bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
      green: "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const mockRecentAlerts = [
    {
      id: "1",
      type: "critical",
      title: "Critical AQI in Delhi NCR",
      message: "AQI reached 340 (Hazardous level)",
      districtName: "New Delhi",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      severity: "CRITICAL"
    },
    {
      id: "2", 
      type: "high",
      title: "Crop Burning Detected",
      message: "Satellite detected crop burning in Punjab",
      districtName: "Punjab Region",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      severity: "HIGH"
    },
    {
      id: "3",
      type: "medium",
      title: "Weather Change Alert", 
      message: "Wind direction shift may affect pollution dispersion",
      districtName: "Mumbai",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      severity: "MEDIUM"
    },
  ];

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  };

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white" data-testid={stat.testId}>
                        {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg ${getStatColor(stat.color)}`}>
                      <Icon size={24} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Map Dashboard */}
        <div className="mb-6">
          <AirQualityMap isAdmin={true} />
        </div>

        {/* Recent Alerts */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6" data-testid="recent-alerts-title">
              Recent Alerts
            </h3>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {mockRecentAlerts.map((alert) => (
                <div key={alert.id} className="py-6 flex items-center justify-between" data-testid={`alert-${alert.id}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${
                      alert.type === 'critical' ? 'bg-red-100 dark:bg-red-900/20' :
                      alert.type === 'high' ? 'bg-orange-100 dark:bg-orange-900/20' :
                      'bg-yellow-100 dark:bg-yellow-900/20'
                    }`}>
                      <AlertTriangle className={
                        alert.type === 'critical' ? 'text-red-600 dark:text-red-400' :
                        alert.type === 'high' ? 'text-orange-600 dark:text-orange-400' :
                        'text-yellow-600 dark:text-yellow-400'
                      } size={20} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{alert.title}</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{alert.message}</p>
                      <p className="text-gray-500 text-xs mt-1">{formatTimestamp(alert.timestamp)}</p>
                    </div>
                  </div>
                  <Badge 
                    variant={alert.type === 'critical' ? 'destructive' : 'secondary'}
                    className={
                      alert.type === 'critical' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200' :
                      alert.type === 'high' ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200' :
                      'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200'
                    }
                  >
                    {alert.severity}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

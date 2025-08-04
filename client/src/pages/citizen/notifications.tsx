import { AlertTriangle, Info, TrendingUp, CheckCircle } from "lucide-react";
import CitizenLayout from "@/components/citizen-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAlerts } from "@/lib/api";

export default function CitizenNotifications() {
  const { data: alerts, isLoading } = useAlerts("DL001"); // Default to Delhi

  // Mock notifications for demo
  const mockNotifications = [
    {
      id: "1",
      type: "critical",
      title: "Air Quality Alert",
      message: "AQI has reached unhealthy levels in your area. Limit outdoor activities.",
      timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
      icon: AlertTriangle,
      color: "red",
    },
    {
      id: "2", 
      type: "info",
      title: "Weather Update",
      message: "Wind speed has increased. Air quality may improve in the next few hours.",
      timestamp: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
      icon: Info,
      color: "yellow",
    },
    {
      id: "3",
      type: "trend",
      title: "Weekly Report", 
      message: "Your area's AQI has improved by 15% compared to last week.",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      icon: TrendingUp,
      color: "blue",
    },
    {
      id: "4",
      type: "good",
      title: "Good Air Quality",
      message: "Air quality has improved to good levels. Great time for outdoor activities!",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
      icon: CheckCircle,
      color: "green",
    },
  ];

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    
    return "Yesterday";
  };

  const getNotificationStyle = (color: string) => {
    const styles = {
      red: "bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500",
      yellow: "bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500", 
      blue: "bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500",
      green: "bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500",
    };
    return styles[color as keyof typeof styles] || styles.blue;
  };

  const getIconColor = (color: string) => {
    const colors = {
      red: "text-red-500",
      yellow: "text-yellow-500",
      blue: "text-blue-500", 
      green: "text-green-500",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <CitizenLayout>
      <div className="p-4 space-y-4">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2" data-testid="notifications-title">
            Notifications
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Stay updated with air quality alerts and updates
          </p>
        </div>

        <div className="space-y-4">
          {mockNotifications.map((notification) => {
            const Icon = notification.icon;
            
            return (
              <Card 
                key={notification.id}
                className={`${getNotificationStyle(notification.color)} rounded-r-lg`}
                data-testid={`notification-${notification.id}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start">
                    <Icon 
                      className={`${getIconColor(notification.color)} mt-1 mr-3 flex-shrink-0`} 
                      size={20} 
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                        {notification.title}
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
                        {notification.message}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 text-xs">
                        {formatTimestamp(notification.timestamp)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Real alerts from API */}
        {alerts && alerts.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Official Alerts
            </h3>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <Card key={alert.id} className="border-l-4 border-orange-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant={alert.type === 'critical' ? 'destructive' : 'secondary'}>
                            {alert.type.toUpperCase()}
                          </Badge>
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {alert.title}
                          </h4>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                          {alert.message}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {alert.sentAt ? formatTimestamp(new Date(alert.sentAt)) : 'Recently'}
                          {alert.recipients && ` • ${alert.recipients.toLocaleString()} recipients`}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </CitizenLayout>
  );
}

import { useState } from "react";
import { AlertTriangle, Bell, Users, TrendingUp, CheckCircle } from "lucide-react";
import AdminLayout from "@/components/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useDistricts, useAlerts, useTriggerEmergency } from "@/lib/api";

export default function AdminAlerts() {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [alertType, setAlertType] = useState("critical");
  const [customMessage, setCustomMessage] = useState("Air quality has reached critical levels. Please stay indoors and avoid outdoor activities.");
  
  const { toast } = useToast();
  const { data: districts } = useDistricts();
  const { data: alerts } = useAlerts();
  const triggerEmergency = useTriggerEmergency();

  const handleTriggerAlert = async () => {
    if (!selectedDistrict) {
      toast({
        title: "Error",
        description: "Please select a district first",
        variant: "destructive",
      });
      return;
    }

    try {
      await triggerEmergency.mutateAsync({
        districtId: selectedDistrict,
        message: customMessage,
      });
      
      toast({
        title: "Emergency Alert Sent",
        description: "Alert has been successfully sent to all citizens in the selected district.",
      });
      
      // Reset form
      setSelectedDistrict("");
      setCustomMessage("Air quality has reached critical levels. Please stay indoors and avoid outdoor activities.");
    } catch (error) {
      toast({
        title: "Failed to Send Alert",
        description: "There was an error sending the emergency alert. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Mock alert history data
  const alertHistory = [
    {
      id: "1",
      type: "critical",
      district: "New Delhi",
      message: "AQI reached hazardous levels. Citizens advised to stay indoors.",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      recipients: 2500000,
      status: "delivered"
    },
    {
      id: "2", 
      type: "high",
      district: "Kanpur",
      message: "Crop burning detected. Air quality expected to deteriorate.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      recipients: 850000,
      status: "delivered"
    },
    {
      id: "3",
      type: "medium",
      district: "Mumbai",
      message: "Weather conditions may improve air quality in evening.",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      recipients: 1200000,
      status: "delivered"
    }
  ];

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString();
  };

  const getBadgeColor = (type: string) => {
    const colors = {
      critical: "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200",
      high: "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200",
      medium: "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200",
      low: "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200"
    };
    return colors[type as keyof typeof colors] || colors.medium;
  };

  const alertStats = [
    {
      title: "Alerts Sent Today",
      value: 47,
      icon: Bell,
      color: "blue",
      testId: "stat-alerts-today"
    },
    {
      title: "Citizens Reached", 
      value: "8.7M",
      icon: Users,
      color: "green",
      testId: "stat-citizens-reached"
    },
    {
      title: "Response Rate",
      value: "94%",
      icon: TrendingUp,
      color: "purple", 
      testId: "stat-response-rate"
    }
  ];

  const getStatColor = (color: string) => {
    const colors = {
      blue: "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
      green: "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400",
      purple: "bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Emergency Alert Control */}
          <Card>
            <CardHeader className="border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="text-lg font-semibold" data-testid="emergency-alert-title">
                Emergency Alert Control
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Trigger immediate alerts to citizens in affected areas
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Select District
                  </label>
                  <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                    <SelectTrigger data-testid="select-district">
                      <SelectValue placeholder="Choose a district" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts?.map((district) => (
                        <SelectItem key={district.id} value={district.id}>
                          {district.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Alert Type
                  </label>
                  <Select value={alertType} onValueChange={setAlertType}>
                    <SelectTrigger data-testid="select-alert-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical AQI Level</SelectItem>
                      <SelectItem value="hazardous">Hazardous Conditions</SelectItem>
                      <SelectItem value="health">Health Emergency</SelectItem>
                      <SelectItem value="pollution">Pollution Source Alert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Message
                  </label>
                  <Textarea 
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    rows={3}
                    placeholder="Enter custom alert message..."
                    data-testid="textarea-alert-message"
                  />
                </div>
                
                <Button 
                  onClick={handleTriggerAlert}
                  disabled={triggerEmergency.isPending || !selectedDistrict}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  data-testid="button-trigger-emergency"
                >
                  {triggerEmergency.isPending ? (
                    "Sending Alert..."
                  ) : (
                    <>
                      <AlertTriangle className="mr-2" size={16} />
                      TRIGGER EMERGENCY ALERT
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Alert History */}
          <Card>
            <CardHeader className="border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="text-lg font-semibold" data-testid="alert-history-title">
                Recent Alerts Sent
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-96 overflow-y-auto">
                {alertHistory.map((alert) => (
                  <div key={alert.id} className="p-4" data-testid={`alert-history-${alert.id}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge className={getBadgeColor(alert.type)}>
                            {alert.type.toUpperCase()}
                          </Badge>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {alert.district}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                          {alert.message}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {formatTimestamp(alert.timestamp)} • {alert.recipients.toLocaleString()} recipients
                        </p>
                      </div>
                      <CheckCircle className="text-green-500" size={16} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {alertStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white" data-testid={stat.testId}>
                        {stat.value}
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
      </div>
    </AdminLayout>
  );
}

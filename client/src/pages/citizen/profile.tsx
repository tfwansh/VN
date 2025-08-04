import { User, Bell, Settings, Info, ChevronRight } from "lucide-react";
import CitizenLayout from "@/components/citizen-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function CitizenProfile() {
  return (
    <CitizenLayout>
      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <User className="text-blue-600 dark:text-blue-400" size={32} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white" data-testid="profile-name">
                  John Doe
                </h3>
                <p className="text-gray-600 dark:text-gray-400">Citizen User</p>
                <p className="text-gray-500 text-sm" data-testid="profile-location">
                  New Delhi, India
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Profile */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4" data-testid="health-profile-title">
              Health Profile
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Respiratory Sensitivity</span>
                <Badge variant="secondary" className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200">
                  Moderate
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Age Group</span>
                <span className="text-gray-900 dark:text-white" data-testid="age-group">25-35</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Activity Level</span>
                <span className="text-gray-900 dark:text-white" data-testid="activity-level">Active</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4" data-testid="notification-settings-title">
              Notification Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">AQI Alerts</span>
                <Switch defaultChecked data-testid="switch-aqi-alerts" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Weather Updates</span>
                <Switch defaultChecked data-testid="switch-weather-updates" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Weekly Reports</span>
                <Switch data-testid="switch-weekly-reports" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Settings */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4" data-testid="app-settings-title">
              App Settings
            </h3>
            <div className="space-y-4">
              <Button 
                variant="ghost" 
                className="w-full justify-between h-auto p-0"
                data-testid="button-change-location"
              >
                <span className="text-gray-700 dark:text-gray-300">Change Location</span>
                <ChevronRight className="text-gray-400" size={16} />
              </Button>
              
              <Button 
                variant="ghost" 
                className="w-full justify-between h-auto p-0"
                data-testid="button-units-preferences"
              >
                <span className="text-gray-700 dark:text-gray-300">Units & Preferences</span>
                <ChevronRight className="text-gray-400" size={16} />
              </Button>
              
              <Button 
                variant="ghost" 
                className="w-full justify-between h-auto p-0"
                data-testid="button-data-privacy"
              >
                <span className="text-gray-700 dark:text-gray-300">Data & Privacy</span>
                <ChevronRight className="text-gray-400" size={16} />
              </Button>
              
              <Button 
                variant="ghost" 
                className="w-full justify-between h-auto p-0"
                data-testid="button-about-vayunetra"
              >
                <span className="text-gray-700 dark:text-gray-300">About VayuNetra</span>
                <ChevronRight className="text-gray-400" size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </CitizenLayout>
  );
}

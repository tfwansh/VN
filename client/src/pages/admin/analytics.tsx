import AdminLayout from "@/components/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function AdminAnalytics() {
  // Mock model performance data
  const modelMetrics = [
    { name: "MAE", value: 12.5, maxValue: 30, color: "bg-blue-500" },
    { name: "RMSE", value: 18.2, maxValue: 40, color: "bg-green-500" },
    { name: "R²", value: 0.87, maxValue: 1, color: "bg-orange-500", isRatio: true },
    { name: "MAPE", value: 15.3, maxValue: 30, color: "bg-purple-500", unit: "%" }
  ];

  // Mock SHAP feature importance data
  const featureImportance = [
    { feature: "PM2.5", importance: 0.85, color: "bg-red-500" },
    { feature: "Wind Speed", importance: 0.65, color: "bg-blue-500" },
    { feature: "Temperature", importance: 0.45, color: "bg-orange-500" },
    { feature: "Humidity", importance: 0.35, color: "bg-green-500" },
    { feature: "Pressure", importance: 0.25, color: "bg-purple-500" }
  ];

  // Mock model drift data (weekly)
  const driftData = [
    { week: 1, score: 0.15, status: "good" },
    { week: 2, score: 0.18, status: "good" },
    { week: 3, score: 0.32, status: "warning" },
    { week: 4, score: 0.41, status: "warning" },
    { week: 5, score: 0.58, status: "critical" },
    { week: 6, score: 0.65, status: "critical" },
    { week: 7, score: 0.78, status: "critical" }
  ];

  const getDriftColor = (status: string) => {
    const colors = {
      good: "bg-green-500",
      warning: "bg-yellow-500", 
      critical: "bg-red-500"
    };
    return colors[status as keyof typeof colors] || colors.good;
  };

  const getDriftGradient = (status: string) => {
    const gradients = {
      good: "bg-gradient-to-t from-green-200 to-green-500",
      warning: "bg-gradient-to-t from-yellow-200 to-yellow-500",
      critical: "bg-gradient-to-t from-red-200 to-red-500"
    };
    return gradients[status as keyof typeof gradients] || gradients.good;
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Model Performance Chart */}
          <Card>
            <CardHeader className="border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="text-lg font-semibold" data-testid="model-performance-title">
                Model Performance (MAE/RMSE)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-64 flex items-end justify-between space-x-4">
                {modelMetrics.map((metric) => {
                  const heightPercent = metric.isRatio 
                    ? (metric.value * 100) 
                    : (metric.value / metric.maxValue) * 100;
                  
                  return (
                    <div key={metric.name} className="flex-1 text-center" data-testid={`metric-${metric.name.toLowerCase()}`}>
                      <div 
                        className={`${metric.color} rounded-t mb-2 flex items-start justify-center text-white text-xs font-medium pt-2`}
                        style={{ height: `${Math.max(heightPercent, 10)}%`, minHeight: '40px' }}
                      >
                        {metric.isRatio ? metric.value.toFixed(2) : metric.value}
                        {metric.unit && metric.unit}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">{metric.name}</div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {metric.isRatio ? metric.value.toFixed(2) : metric.value}
                        {metric.unit && metric.unit}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* SHAP Feature Importance */}
          <Card>
            <CardHeader className="border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="text-lg font-semibold" data-testid="feature-importance-title">
                Feature Importance (SHAP)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {featureImportance.map((feature) => (
                  <div key={feature.feature} className="space-y-2" data-testid={`feature-${feature.feature.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {feature.feature}
                      </span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {feature.importance.toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-300 ${feature.color}`}
                        style={{ width: `${feature.importance * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Model Drift Monitoring */}
        <Card>
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="text-lg font-semibold" data-testid="model-drift-title">
              Model Drift Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="h-48 flex items-end justify-between space-x-2">
                {driftData.map((point) => {
                  const heightPercent = (point.score / 1.0) * 100;
                  
                  return (
                    <div 
                      key={point.week} 
                      className="flex-1 text-center"
                      data-testid={`drift-week-${point.week}`}
                    >
                      <div 
                        className={`${getDriftGradient(point.status)} rounded-t mb-2`}
                        style={{ height: `${Math.max(heightPercent, 10)}%`, minHeight: '20px' }}
                      />
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Week {point.week}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Current Drift Score:</span>
                  <span className="font-semibold text-red-600 dark:text-red-400 ml-2" data-testid="current-drift-score">
                    0.78
                  </span>
                </div>
                <Badge variant="destructive" className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200">
                  Retraining Required
                </Badge>
              </div>
              
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p>Model performance has degraded significantly over the past weeks. Immediate retraining is recommended to maintain prediction accuracy.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

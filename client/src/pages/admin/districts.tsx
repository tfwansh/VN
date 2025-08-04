import { Search, Filter, TrendingUp, TrendingDown, Minus, Eye, AlertTriangle } from "lucide-react";
import AdminLayout from "@/components/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDistricts } from "@/lib/api";
import { getAqiCategory } from "@/lib/constants";

export default function AdminDistricts() {
  const { data: districts, isLoading } = useDistricts();

  // Mock AQI data for districts
  const mockDistrictData = [
    {
      id: "DL001",
      name: "New Delhi",
      state: "Delhi", 
      currentAqi: 253,
      trend: 12, // percentage change
      riskLevel: "Critical",
      forecast: "May breach 300"
    },
    {
      id: "MH001",
      name: "Mumbai", 
      state: "Maharashtra",
      currentAqi: 178,
      trend: -5,
      riskLevel: "High", 
      forecast: "Stable"
    },
    {
      id: "KA001",
      name: "Bangalore",
      state: "Karnataka",
      currentAqi: 95,
      trend: 0,
      riskLevel: "Medium",
      forecast: "Good"
    },
    {
      id: "UP001", 
      name: "Kanpur",
      state: "Uttar Pradesh",
      currentAqi: 315,
      trend: 20,
      riskLevel: "Critical",
      forecast: "May reach Hazardous"
    },
    {
      id: "GA001",
      name: "Goa",
      state: "Goa", 
      currentAqi: 42,
      trend: -8,
      riskLevel: "Low",
      forecast: "Excellent"
    }
  ];

  const getAqiBadgeVariant = (aqi: number) => {
    const category = getAqiCategory(aqi);
    if (aqi <= 50) return "default";
    if (aqi <= 100) return "secondary";
    if (aqi <= 200) return "secondary"; 
    if (aqi <= 300) return "destructive";
    return "destructive";
  };

  const getAqiBadgeColor = (aqi: number) => {
    if (aqi <= 50) return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200";
    if (aqi <= 100) return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200";
    if (aqi <= 200) return "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200";
    if (aqi <= 300) return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200";
    return "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200";
  };

  const getRiskBadgeColor = (risk: string) => {
    const colors = {
      "Critical": "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200",
      "High": "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200", 
      "Medium": "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200",
      "Low": "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200"
    };
    return colors[risk as keyof typeof colors] || colors.Medium;
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="text-red-500" size={16} />;
    if (trend < 0) return <TrendingDown className="text-green-500" size={16} />;
    return <Minus className="text-gray-500" size={16} />;
  };

  const getTrendColor = (trend: number) => {
    if (trend > 0) return "text-red-600 dark:text-red-400";
    if (trend < 0) return "text-green-600 dark:text-green-400";
    return "text-gray-600 dark:text-gray-400";
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="p-6">
          <div className="text-center py-8">Loading districts...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <Card>
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold" data-testid="districts-title">
                District Monitoring
              </CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input 
                    placeholder="Search districts..." 
                    className="pl-10 w-64"
                    data-testid="input-search-districts"
                  />
                </div>
                <Button variant="outline" size="sm" data-testid="button-filter">
                  <Filter size={16} className="mr-1" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800">
                    <TableHead className="font-medium">District</TableHead>
                    <TableHead className="font-medium">Current AQI</TableHead>
                    <TableHead className="font-medium">Trend</TableHead>
                    <TableHead className="font-medium">Risk Level</TableHead>
                    <TableHead className="font-medium">Forecast</TableHead>
                    <TableHead className="font-medium">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDistrictData.map((district) => {
                    const category = getAqiCategory(district.currentAqi);
                    
                    return (
                      <TableRow key={district.id} data-testid={`district-row-${district.id}`}>
                        <TableCell>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{district.name}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{district.id}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getAqiBadgeColor(district.currentAqi)}>
                            {district.currentAqi} - {category.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(district.trend)}
                            <span className={`text-sm font-medium ${getTrendColor(district.trend)}`}>
                              {district.trend > 0 ? '+' : ''}{district.trend}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getRiskBadgeColor(district.riskLevel)}>
                            {district.riskLevel}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            {district.forecast.includes("breach") || district.forecast.includes("Hazardous") ? (
                              <AlertTriangle className="text-orange-500" size={16} />
                            ) : (
                              <div className="w-4 h-4 rounded-full bg-green-500" />
                            )}
                            <span className="text-sm text-gray-900 dark:text-white">{district.forecast}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-800"
                              data-testid={`button-view-details-${district.id}`}
                            >
                              <Eye size={14} className="mr-1" />
                              View Details
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className={district.riskLevel === "Critical" ? 
                                "text-red-600 dark:text-red-400 hover:text-red-800" : 
                                "text-orange-600 dark:text-orange-400 hover:text-orange-800"
                              }
                              data-testid={`button-send-alert-${district.id}`}
                            >
                              <AlertTriangle size={14} className="mr-1" />
                              {district.riskLevel === "Critical" ? "Emergency Alert" : "Send Alert"}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            
            <div className="px-6 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700 dark:text-gray-300" data-testid="pagination-info">
                  Showing 1-{mockDistrictData.length} of {districts?.length || 248} districts
                </div>
                <div className="flex space-x-1">
                  <Button variant="outline" size="sm" data-testid="button-previous">
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" data-testid="button-next">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

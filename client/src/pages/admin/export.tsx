import { useState } from "react";
import { Download, Share, Calendar, FileText, Database, Cloud } from "lucide-react";
import AdminLayout from "@/components/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useDistricts, useExportData } from "@/lib/api";

export default function AdminExport() {
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-01-31");
  const [selectedDataTypes, setSelectedDataTypes] = useState<string[]>(["aqi", "history"]);
  const [exportFormat, setExportFormat] = useState("csv");

  const { toast } = useToast();
  const { data: districts } = useDistricts();
  const exportData = useExportData();

  const dataTypeOptions = [
    { id: "aqi", label: "Real-time AQI Data" },
    { id: "history", label: "Historical Data" },
    { id: "weather", label: "Weather Data" },
    { id: "forecast", label: "Forecast Data" },
    { id: "alerts", label: "Alert History" }
  ];

  const handleDistrictToggle = (districtId: string, checked: boolean) => {
    setSelectedDistricts(prev => 
      checked 
        ? [...prev, districtId]
        : prev.filter(id => id !== districtId)
    );
  };

  const handleSelectAllDistricts = () => {
    if (selectedDistricts.length === districts?.length) {
      setSelectedDistricts([]);
    } else {
      setSelectedDistricts(districts?.map(d => d.id) || []);
    }
  };

  const handleDataTypeToggle = (dataType: string, checked: boolean) => {
    setSelectedDataTypes(prev =>
      checked
        ? [...prev, dataType]
        : prev.filter(type => type !== dataType)
    );
  };

  const handleExportData = async () => {
    if (selectedDistricts.length === 0) {
      toast({
        title: "No Districts Selected",
        description: "Please select at least one district to export data.",
        variant: "destructive",
      });
      return;
    }

    if (selectedDataTypes.length === 0) {
      toast({
        title: "No Data Types Selected", 
        description: "Please select at least one data type to export.",
        variant: "destructive",
      });
      return;
    }

    try {
      const blob = await exportData.mutateAsync({
        districtIds: selectedDistricts,
        startDate,
        endDate,
        dataTypes: selectedDataTypes
      });

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `vayunetra_export_${new Date().toISOString().split('T')[0]}.${exportFormat}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast({
        title: "Export Successful",
        description: "Your data export has been downloaded successfully.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error exporting your data. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Mock export history
  const exportHistory = [
    {
      id: "1",
      filename: "Delhi_Mumbai_AQI_Data.csv",
      description: "2 districts • 30 days • Real-time & Historical",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      size: "2.5 MB"
    },
    {
      id: "2", 
      filename: "Weekly_Report_All_Districts.pdf",
      description: "248 districts • 7 days • Summary Report",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      size: "18.7 MB"
    },
    {
      id: "3",
      filename: "Forecast_Data_NCR.json",
      description: "5 districts • 72h forecast • JSON format",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      size: "890 KB"
    }
  ];

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    if (diffDays === 1) return "yesterday";
    return `${diffDays} days ago`;
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <Card>
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="text-lg font-semibold" data-testid="export-title">
              Data Export
            </CardTitle>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Export air quality data for analysis and reporting
            </p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Export Configuration */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Districts
                  </label>
                  <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-3 max-h-40 overflow-y-auto bg-gray-50 dark:bg-gray-800">
                    <div className="mb-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleSelectAllDistricts}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 p-0"
                        data-testid="button-select-all-districts"
                      >
                        {selectedDistricts.length === districts?.length ? "Deselect All" : "Select All"}
                      </Button>
                    </div>
                    {districts?.map((district) => (
                      <div key={district.id} className="flex items-center space-x-2 mb-2">
                        <Checkbox 
                          id={district.id}
                          checked={selectedDistricts.includes(district.id)}
                          onCheckedChange={(checked) => handleDistrictToggle(district.id, checked as boolean)}
                          data-testid={`checkbox-district-${district.id}`}
                        />
                        <label 
                          htmlFor={district.id} 
                          className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
                        >
                          {district.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Date Range
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      data-testid="input-start-date"
                    />
                    <Input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      data-testid="input-end-date"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Data Type
                  </label>
                  <div className="space-y-2">
                    {dataTypeOptions.map((option) => (
                      <div key={option.id} className="flex items-center space-x-2">
                        <Checkbox 
                          id={option.id}
                          checked={selectedDataTypes.includes(option.id)}
                          onCheckedChange={(checked) => handleDataTypeToggle(option.id, checked as boolean)}
                          data-testid={`checkbox-data-type-${option.id}`}
                        />
                        <label 
                          htmlFor={option.id}
                          className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
                        >
                          {option.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Export Format
                  </label>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger data-testid="select-export-format">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV (Comma Separated Values)</SelectItem>
                      <SelectItem value="json">JSON (JavaScript Object Notation)</SelectItem>
                      <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  onClick={handleExportData}
                  disabled={exportData.isPending || selectedDistricts.length === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  data-testid="button-export-data"
                >
                  {exportData.isPending ? (
                    "Preparing Export..."
                  ) : (
                    <>
                      <Download className="mr-2" size={16} />
                      EXPORT DATA
                    </>
                  )}
                </Button>
              </div>

              {/* Export History */}
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-4" data-testid="export-history-title">
                  Recent Exports
                </h4>
                <div className="space-y-3">
                  {exportHistory.map((export_item) => (
                    <Card key={export_item.id} className="border border-gray-200 dark:border-gray-600">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h5 className="font-medium text-gray-900 dark:text-white mb-1" data-testid={`export-filename-${export_item.id}`}>
                              {export_item.filename}
                            </h5>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                              {export_item.description}
                            </p>
                            <p className="text-gray-500 text-xs">
                              Exported {formatTimestamp(export_item.timestamp)} • {export_item.size}
                            </p>
                          </div>
                          <div className="flex space-x-2 ml-4">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 p-1"
                              data-testid={`button-download-${export_item.id}`}
                            >
                              <Download size={16} />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="text-gray-600 dark:text-gray-400 hover:text-gray-800 p-1"
                              data-testid={`button-share-${export_item.id}`}
                            >
                              <Share size={16} />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

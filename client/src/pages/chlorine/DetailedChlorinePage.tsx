import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import Sidebar from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Droplet, RefreshCw, Download, X, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface RegionalChlorineStats {
  region: string;
  totalConnected: number;
  totalOnline: number;
  onlineWithWater: number;
  onlineWithoutWater: number;
  totalOffline: number;
  offlineWithWater: number;
  offlineWithoutWater: number;
  offlineSince7Days: number;
  offlineSince3Days: number;
  chlorineOptimal: number;
  chlorineAboveOptimal: number;
  chlorineBelowOptimal: number;
}

interface SensorDetail {
  region: string;
  circle: string;
  division: string;
  sub_division: string;
  block: string;
  scheme_id: string;
  scheme_name: string;
  village_name: string;
  esr_name: string;
  chlorine_connected: string;
  chlorine_status: string;
  water_value_day1: number | null;
  water_date_day1: string | null;
  water_value_day2: number | null;
  water_date_day2: string | null;
  water_value_day3: number | null;
  water_date_day3: string | null;
  water_value_day4: number | null;
  water_date_day4: string | null;
  water_value_day5: number | null;
  water_date_day5: string | null;
  water_value_day6: number | null;
  water_date_day6: string | null;
  water_value_day7: number | null;
  water_date_day7: string | null;
  chlorine_value_1: number | null;
  chlorine_date_day_1: string | null;
  chlorine_value_2: number | null;
  chlorine_date_day_2: string | null;
  chlorine_value_3: number | null;
  chlorine_date_day_3: string | null;
  chlorine_value_4: number | null;
  chlorine_date_day_4: string | null;
  chlorine_value_5: number | null;
  chlorine_date_day_5: string | null;
  chlorine_value_6: number | null;
  chlorine_date_day_6: string | null;
  chlorine_value_7: number | null;
  chlorine_date_day_7: string | null;
}

interface ClickedCell {
  statisticType: string;
  region: string;
  label: string;
}

const DetailedChlorinePage = () => {
  const { toast } = useToast();
  const [clickedCell, setClickedCell] = useState<ClickedCell | null>(null);
  const [selectedSensor, setSelectedSensor] = useState<SensorDetail | null>(
    null,
  );
  const [selectedRegion, setSelectedRegion] = useState<string>("");

  // Helper function to format date
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "N/A";
    try {
      const parts = dateStr.split("-");
      if (parts.length === 3) {
        return `${parts[0]}-${parts[1]}`;
      }
      return dateStr;
    } catch {
      return dateStr || "N/A";
    }
  };

  // Fetch regional chlorine statistics
  const {
    data: regionalStats = [],
    isLoading,
    error,
    refetch,
  } = useQuery<RegionalChlorineStats[]>({
    queryKey: ["/api/chlorine/regional-stats"],
  });

  // Fetch detailed sensor list when a cell is clicked
  const { data: sensorDetails, isLoading: isLoadingDetails } = useQuery<{
    data: SensorDetail[];
    count: number;
  }>({
    queryKey: [
      "/api/chlorine/details",
      clickedCell?.statisticType,
      clickedCell?.region,
    ],
    enabled: !!clickedCell,
    queryFn: async () => {
      const params = new URLSearchParams();
      if (clickedCell?.region) params.append("region", clickedCell.region);

      const response = await fetch(
        `/api/chlorine/details/${clickedCell?.statisticType}?${params.toString()}`,
      );

      if (!response.ok) throw new Error("Failed to fetch sensor details");
      return response.json();
    },
  });

  // Handle error
  useEffect(() => {
    if (error) {
      toast({
        title: "Error",
        description: "Failed to load chlorine sensor statistics",
        variant: "destructive",
      });
    }
  }, [error, toast]);

  // Set initial selected region when data loads
  useEffect(() => {
    if (regionalStats && regionalStats.length > 0 && !selectedRegion) {
      setSelectedRegion(regionalStats[0].region);
    }
  }, [regionalStats, selectedRegion]);

  // Calculate totals across all regions
  const totals = useMemo(() => {
    if (!regionalStats || regionalStats.length === 0) {
      return {
        totalConnected: 0,
        totalOnline: 0,
        onlineWithWater: 0,
        onlineWithoutWater: 0,
        totalOffline: 0,
        offlineWithWater: 0,
        offlineWithoutWater: 0,
        offlineSince7Days: 0,
        offlineSince3Days: 0,
        chlorineOptimal: 0,
        chlorineAboveOptimal: 0,
        chlorineBelowOptimal: 0,
      };
    }

    return regionalStats.reduce(
      (acc, stat) => ({
        totalConnected: acc.totalConnected + stat.totalConnected,
        totalOnline: acc.totalOnline + stat.totalOnline,
        onlineWithWater: acc.onlineWithWater + stat.onlineWithWater,
        onlineWithoutWater: acc.onlineWithoutWater + stat.onlineWithoutWater,
        totalOffline: acc.totalOffline + stat.totalOffline,
        offlineWithWater: acc.offlineWithWater + stat.offlineWithWater,
        offlineWithoutWater: acc.offlineWithoutWater + stat.offlineWithoutWater,
        offlineSince7Days: acc.offlineSince7Days + stat.offlineSince7Days,
        offlineSince3Days: acc.offlineSince3Days + stat.offlineSince3Days,
        chlorineOptimal: acc.chlorineOptimal + stat.chlorineOptimal,
        chlorineAboveOptimal: acc.chlorineAboveOptimal + stat.chlorineAboveOptimal,
        chlorineBelowOptimal: acc.chlorineBelowOptimal + stat.chlorineBelowOptimal,
      }),
      {
        totalConnected: 0,
        totalOnline: 0,
        onlineWithWater: 0,
        onlineWithoutWater: 0,
        totalOffline: 0,
        offlineWithWater: 0,
        offlineWithoutWater: 0,
        offlineSince7Days: 0,
        offlineSince3Days: 0,
        chlorineOptimal: 0,
        chlorineAboveOptimal: 0,
        chlorineBelowOptimal: 0,
      },
    );
  }, [regionalStats]);

  const handleCellClick = (
    statisticType: string,
    region: string,
    label: string,
  ) => {
    setClickedCell({ statisticType, region, label });
  };

  const handleDownloadExcel = () => {
    if (!clickedCell) return;

    const params = new URLSearchParams();
    if (clickedCell.region) params.append("region", clickedCell.region);

    const url = `/api/chlorine/export/${clickedCell.statisticType}?${params.toString()}`;
    window.open(url, "_blank");
  };

  const renderClickableBadge = (
    value: number,
    statisticType: string,
    region: string,
    label: string,
    className: string,
  ) => (
    <Badge
      variant="secondary"
      className={`${className} cursor-pointer hover:opacity-80 transition-opacity`}
      onClick={() => handleCellClick(statisticType, region, label)}
      data-testid={`badge-${statisticType}-${region}`}
    >
      {value}
    </Badge>
  );

  return (
    <DashboardLayout>
      <div className="flex h-full">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <div className="flex-1 px-4 py-6">
          <div className="w-full max-w-[1800px] mx-auto">
            {/* Header */}
            <div className="border-b pb-4 mb-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Droplet className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Detailed Chlorine Sensor Statistics
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Regional breakdown of chlorine sensor connectivity and
                    status. Click any number to view details.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => refetch()}
                variant="outline"
                size="sm"
                data-testid="button-refresh-stats"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>

            {/* Statistics Table */}
            <Card data-testid="card-regional-stats">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplet className="h-5 w-5 text-blue-600" />
                  Regional Chlorine Sensor Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-blue-50 dark:bg-blue-900/20">
                          <TableHead className="font-bold text-gray-900 dark:text-white min-w-[150px]">
                            Region
                          </TableHead>
                          <TableHead className="font-bold text-center text-gray-900 dark:text-white min-w-[120px]">
                            Connected
                          </TableHead>
                          <TableHead className="font-bold text-center text-gray-900 dark:text-white min-w-[100px]">
                            Online
                          </TableHead>
                          <TableHead className="font-bold text-center text-green-700 dark:text-green-400 min-w-[130px]">
                            Online + Water
                          </TableHead>
                          <TableHead className="font-bold text-center text-orange-700 dark:text-orange-400 min-w-[140px]">
                            Online - Water
                          </TableHead>
                          <TableHead className="font-bold text-center text-gray-900 dark:text-white min-w-[100px]">
                            Offline
                          </TableHead>
                          <TableHead className="font-bold text-center text-green-700 dark:text-green-400 min-w-[130px]">
                            Offline + Water
                          </TableHead>
                          <TableHead className="font-bold text-center text-orange-700 dark:text-orange-400 min-w-[140px]">
                            Offline - Water
                          </TableHead>
                          <TableHead className="font-bold text-center text-red-700 dark:text-red-400 min-w-[120px]">
                            Offline less than 3 Days
                          </TableHead>
                          <TableHead className="font-bold text-center text-amber-700 dark:text-amber-400 min-w-[120px]">
                            Offline 3+ Days
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {regionalStats.map((stat, index) => (
                          <TableRow
                            key={stat.region}
                            className="hover:bg-gray-50 dark:hover:bg-gray-800"
                            data-testid={`row-region-${index}`}
                          >
                            <TableCell
                              className="font-semibold"
                              data-testid={`text-region-name-${index}`}
                            >
                              {stat.region}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-connected-${index}`}
                            >
                              {renderClickableBadge(
                                stat.totalConnected,
                                "connected",
                                stat.region,
                                "Connected",
                                "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-online-${index}`}
                            >
                              {renderClickableBadge(
                                stat.totalOnline,
                                "online",
                                stat.region,
                                "Online",
                                "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-online-water-${index}`}
                            >
                              {renderClickableBadge(
                                stat.onlineWithWater,
                                "online-with-water",
                                stat.region,
                                "Online with Water",
                                "bg-green-50 text-green-700 dark:bg-green-900/50 dark:text-green-300",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-online-no-water-${index}`}
                            >
                              {renderClickableBadge(
                                stat.onlineWithoutWater,
                                "online-without-water",
                                stat.region,
                                "Online without Water",
                                "bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-offline-${index}`}
                            >
                              {renderClickableBadge(
                                stat.totalOffline,
                                "offline",
                                stat.region,
                                "Offline",
                                "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-offline-water-${index}`}
                            >
                              {renderClickableBadge(
                                stat.offlineWithWater,
                                "offline-with-water",
                                stat.region,
                                "Offline with Water",
                                "bg-green-50 text-green-700 dark:bg-green-900/50 dark:text-green-300",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-offline-no-water-${index}`}
                            >
                              {renderClickableBadge(
                                stat.offlineWithoutWater,
                                "offline-without-water",
                                stat.region,
                                "Offline without Water",
                                "bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-offline-7days-${index}`}
                            >
                              {renderClickableBadge(
                                stat.offlineSince7Days,
                                "offline-7days",
                                stat.region,
                                "Offline 7+ Days",
                                "bg-red-600 text-white dark:bg-red-700",
                              )}
                            </TableCell>
                            <TableCell
                              className="text-center"
                              data-testid={`text-offline-3days-${index}`}
                            >
                              {renderClickableBadge(
                                stat.offlineSince3Days,
                                "offline-3days",
                                stat.region,
                                "Offline 3+ Days",
                                "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
                              )}
                            </TableCell>
                          </TableRow>
                        ))}

                        {/* Totals Row */}
                        <TableRow className="bg-blue-100 dark:bg-blue-900/40 font-bold border-t-2 border-blue-300">
                          <TableCell
                            className="font-bold text-lg"
                            data-testid="text-total-label"
                          >
                            TOTAL
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-connected"
                          >
                            <Badge
                              className="bg-blue-600 text-white dark:bg-blue-700 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "connected",
                                  "",
                                  "All Connected Sensors",
                                )
                              }
                            >
                              {totals.totalConnected}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-online"
                          >
                            <Badge
                              className="bg-green-600 text-white dark:bg-green-700 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "online",
                                  "",
                                  "All Online Sensors",
                                )
                              }
                            >
                              {totals.totalOnline}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-online-water"
                          >
                            <Badge
                              className="bg-green-500 text-white dark:bg-green-600 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "online-with-water",
                                  "",
                                  "All Online with Water",
                                )
                              }
                            >
                              {totals.onlineWithWater}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-online-no-water"
                          >
                            <Badge
                              className="bg-orange-500 text-white dark:bg-orange-600 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "online-without-water",
                                  "",
                                  "All Online without Water",
                                )
                              }
                            >
                              {totals.onlineWithoutWater}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-offline"
                          >
                            <Badge
                              className="bg-red-600 text-white dark:bg-red-700 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "offline",
                                  "",
                                  "All Offline Sensors",
                                )
                              }
                            >
                              {totals.totalOffline}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-offline-water"
                          >
                            <Badge
                              className="bg-green-500 text-white dark:bg-green-600 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "offline-with-water",
                                  "",
                                  "All Offline with Water",
                                )
                              }
                            >
                              {totals.offlineWithWater}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-offline-no-water"
                          >
                            <Badge
                              className="bg-orange-500 text-white dark:bg-orange-600 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "offline-without-water",
                                  "",
                                  "All Offline without Water",
                                )
                              }
                            >
                              {totals.offlineWithoutWater}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-offline-7days"
                          >
                            <Badge
                              className="bg-red-700 text-white dark:bg-red-800 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "offline-7days",
                                  "",
                                  "All Offline 7+ Days",
                                )
                              }
                            >
                              {totals.offlineSince7Days}
                            </Badge>
                          </TableCell>
                          <TableCell
                            className="text-center"
                            data-testid="text-total-offline-3days"
                          >
                            <Badge
                              className="bg-amber-600 text-white dark:bg-amber-700 font-bold text-base cursor-pointer hover:opacity-80"
                              onClick={() =>
                                handleCellClick(
                                  "offline-3days",
                                  "",
                                  "All Offline 3+ Days",
                                )
                              }
                            >
                              {totals.offlineSince3Days}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Detailed Sensor List */}
            {clickedCell && (
              <Card className="mt-6" data-testid="card-sensor-details">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Droplet className="h-5 w-5 text-blue-600" />
                    {clickedCell.label} - {clickedCell.region || "All Regions"}
                    <Badge variant="secondary" className="ml-2">
                      {sensorDetails?.count || 0} sensors
                    </Badge>
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleDownloadExcel}
                      variant="outline"
                      size="sm"
                      data-testid="button-download-excel"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export to Excel
                    </Button>
                    <Button
                      onClick={() => setClickedCell(null)}
                      variant="outline"
                      size="sm"
                      data-testid="button-close-details"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {isLoadingDetails ? (
                    <div className="space-y-2">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                    </div>
                  ) : sensorDetails && sensorDetails.data.length > 0 ? (
                    <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                      <Table>
                        <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 z-10">
                          <TableRow className="bg-gray-50 dark:bg-gray-800">
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Region
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Circle
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Division
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Sub Division
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Block
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Scheme ID
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Scheme Name
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Village
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              ESR Name
                            </TableHead>
                            <TableHead className="font-bold !px-2 !py-1.5 !h-auto text-xs">
                              Status
                            </TableHead>
                            <TableHead className="font-bold text-center !px-2 !py-1.5 !h-auto text-xs tabular-nums">
                              Water Supply (
                              {sensorDetails?.data?.[0]?.water_date_day7
                                ? formatDate(
                                    sensorDetails.data[0].water_date_day7,
                                  )
                                : "N/A"}
                              )
                            </TableHead>
                            <TableHead className="font-bold text-center !px-2 !py-1.5 !h-auto text-xs tabular-nums">
                              Chlorine (mg/l) (
                              {sensorDetails?.data?.[0]?.chlorine_date_day_7
                                ? formatDate(
                                    sensorDetails.data[0].chlorine_date_day_7,
                                  )
                                : "N/A"}
                              )
                            </TableHead>
                            <TableHead className="font-bold text-center !px-2 !py-1.5 !h-auto text-xs min-w-[150px]">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {sensorDetails.data.map((sensor, idx) => (
                            <TableRow
                              key={`${sensor.scheme_id}-${sensor.village_name}-${sensor.esr_name}-${idx}`}
                              className="hover:bg-gray-50 dark:hover:bg-gray-800"
                              data-testid={`row-sensor-${idx}`}
                            >
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.region}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.circle}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.division}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.sub_division}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.block}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.scheme_id}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.scheme_name}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.village_name}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                {sensor.esr_name}
                              </TableCell>
                              <TableCell className="!px-2 !py-1.5 text-xs">
                                <Badge
                                  variant={
                                    sensor.chlorine_status === "Online"
                                      ? "default"
                                      : "destructive"
                                  }
                                  className={
                                    sensor.chlorine_status === "Online"
                                      ? "bg-green-600 text-xs"
                                      : "bg-red-600 text-xs"
                                  }
                                >
                                  {sensor.chlorine_status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-center !px-2 !py-1.5 text-xs tabular-nums">
                                {sensor.water_value_day7 !== null &&
                                sensor.water_value_day7 !== undefined
                                  ? Number(sensor.water_value_day7).toFixed(2)
                                  : "N/A"}
                              </TableCell>
                              <TableCell className="text-center !px-2 !py-1.5 text-xs tabular-nums">
                                {sensor.chlorine_value_7 !== null &&
                                sensor.chlorine_value_7 !== undefined
                                  ? Number(sensor.chlorine_value_7).toFixed(2)
                                  : "N/A"}
                              </TableCell>
                              <TableCell className="text-center !px-2 !py-1.5 text-xs">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setSelectedSensor(sensor)}
                                  className="whitespace-nowrap text-xs h-7 px-2"
                                  data-testid={`button-view-details-${idx}`}
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  View Details
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No sensors found for this category
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* 7-Day History Modal */}
      <Dialog
        open={!!selectedSensor}
        onOpenChange={(open) => !open && setSelectedSensor(null)}
      >
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader className="text-center">
            <DialogTitle className="flex items-center justify-center gap-2 text-lg font-bold">
              <Droplet className="h-5 w-5 text-blue-600" />
              7-Day Water Supply & Chlorine History
            </DialogTitle>
            <DialogDescription>
              {selectedSensor && (
                <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">
                  <p className="text-center">
                    <strong>Scheme:</strong> {selectedSensor.scheme_name}
                  </p>
                  <p className="text-center">
                    <strong>Village:</strong> {selectedSensor.village_name}
                  </p>
                  <p className="text-center">
                    <strong>ESR:</strong> {selectedSensor.esr_name}
                  </p>
                  <p className="text-center">
                    <strong>Region:</strong> {selectedSensor.region}
                  </p>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>

          {selectedSensor && (
            <div className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow className="bg-blue-50 dark:bg-blue-900/20">
                    <TableHead className="font-bold text-center !px-3 !py-2 !h-auto text-sm">
                      Day
                    </TableHead>
                    <TableHead className="font-bold text-center !px-3 !py-2 !h-auto text-sm">
                      Date
                    </TableHead>
                    <TableHead className="font-bold text-center !px-3 !py-2 !h-auto text-sm">
                      Water Supply
                    </TableHead>
                    <TableHead className="font-bold text-center !px-3 !py-2 !h-auto text-sm">
                      Chlorine (mg/l)
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 1
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day1)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day1 !== null &&
                      selectedSensor.water_value_day1 !== undefined
                        ? Number(selectedSensor.water_value_day1).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_1 !== null &&
                      selectedSensor.chlorine_value_1 !== undefined
                        ? Number(selectedSensor.chlorine_value_1).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 2
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day2)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day2 !== null &&
                      selectedSensor.water_value_day2 !== undefined
                        ? Number(selectedSensor.water_value_day2).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_2 !== null &&
                      selectedSensor.chlorine_value_2 !== undefined
                        ? Number(selectedSensor.chlorine_value_2).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 3
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day3)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day3 !== null &&
                      selectedSensor.water_value_day3 !== undefined
                        ? Number(selectedSensor.water_value_day3).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_3 !== null &&
                      selectedSensor.chlorine_value_3 !== undefined
                        ? Number(selectedSensor.chlorine_value_3).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 4
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day4)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day4 !== null &&
                      selectedSensor.water_value_day4 !== undefined
                        ? Number(selectedSensor.water_value_day4).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_4 !== null &&
                      selectedSensor.chlorine_value_4 !== undefined
                        ? Number(selectedSensor.chlorine_value_4).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 5
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day5)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day5 !== null &&
                      selectedSensor.water_value_day5 !== undefined
                        ? Number(selectedSensor.water_value_day5).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_5 !== null &&
                      selectedSensor.chlorine_value_5 !== undefined
                        ? Number(selectedSensor.chlorine_value_5).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 6
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day6)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day6 !== null &&
                      selectedSensor.water_value_day6 !== undefined
                        ? Number(selectedSensor.water_value_day6).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_6 !== null &&
                      selectedSensor.chlorine_value_6 !== undefined
                        ? Number(selectedSensor.chlorine_value_6).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-center !px-3 !py-2">
                      Day 7
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2">
                      {formatDate(selectedSensor.water_date_day7)}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.water_value_day7 !== null &&
                      selectedSensor.water_value_day7 !== undefined
                        ? Number(selectedSensor.water_value_day7).toFixed(2)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center !px-3 !py-2 tabular-nums">
                      {selectedSensor.chlorine_value_7 !== null &&
                      selectedSensor.chlorine_value_7 !== undefined
                        ? Number(selectedSensor.chlorine_value_7).toFixed(2)
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default DetailedChlorinePage;

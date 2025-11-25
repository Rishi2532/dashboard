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
import { Droplet, RefreshCw, Download, X, Eye, FileDown, BarChart3, Calendar, Building2, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

interface RegionalChlorineStats {
  region: string;
  totalConnected: number;
  totalOnline: number;
  onlineWithWater: number;
  onlineWithWaterChlorineOptimal: number;
  onlineWithWaterChlorineAbove: number;
  onlineWithWaterChlorineBelow: number;
  onlineWithWaterNoChlorineData: number;
  onlineWithoutWater: number;
  onlineWithoutWaterChlorineOptimal: number;
  onlineWithoutWaterChlorineAbove: number;
  onlineWithoutWaterChlorineBelow: number;
  totalOffline: number;
  offlineSince7Days: number;
  offlineSince30Days: number;
  offlineSince3Days: number;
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

interface DayWiseBreakdown {
  days: number;
  offline: number;
  below_0_2: number;
  above_0_5: number;
  optimal_0_2_0_5: number;
}

interface DayWiseClickedCell {
  metric: "offline" | "below_0_2" | "above_0_5" | "optimal_0_2_0_5";
  days: number;
  label: string;
}

interface DayWiseSensor {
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
  last_seen: string | null;
  consecutive_days: number;
  latest_chlorine_value: number | null;
  latest_chlorine_date: string | null;
}

interface DivisionSummary {
  region: string;
  division: string;
  totalVillages: number;
  villagesWithWater: number;
  villagesNoWater: number;
  villagesAbove55: number;
  villagesBelow55: number;
}

interface DivisionVillage {
  region: string;
  circle: string;
  division: string;
  sub_division: string;
  block: string;
  scheme_id: string;
  scheme_name: string;
  village_name: string;
  population: number | null;
  lpcd_value_day7: number | null;
  water_value_day7: number | null;
  water_date_day7: string | null;
}

interface ClickedDivisionCell {
  division: string;
  region: string;
  metric: "withWater" | "noWater" | "above55" | "below55";
  label: string;
}

const DetailedChlorinePage = () => {
  const { toast } = useToast();
  const [mainTab, setMainTab] = useState<string>("regional");
  const [clickedCell, setClickedCell] = useState<ClickedCell | null>(null);
  const [selectedSensor, setSelectedSensor] = useState<SensorDetail | null>(
    null,
  );
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [dayWiseRegion, setDayWiseRegion] = useState<string>("");
  const [clickedDayWiseCell, setClickedDayWiseCell] =
    useState<DayWiseClickedCell | null>(null);
  const [divisionWiseRegion, setDivisionWiseRegion] =
    useState<string>("All Regions");
  const [clickedDivisionCell, setClickedDivisionCell] =
    useState<ClickedDivisionCell | null>(null);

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
      if (clickedCell?.region && clickedCell.region !== "All Regions") {
        params.append("region", clickedCell.region);
      }

      const response = await fetch(
        `/api/chlorine/details/${clickedCell?.statisticType}?${params.toString()}`,
      );

      if (!response.ok) throw new Error("Failed to fetch sensor details");
      return response.json();
    },
  });

  // Fetch day-wise breakdown
  const { data: dayWiseData, isLoading: isLoadingDayWise } = useQuery<{
    success: boolean;
    data: DayWiseBreakdown[];
    region: string;
  }>({
    queryKey: ["/api/chlorine/day-wise-breakdown", dayWiseRegion],
    enabled: !!dayWiseRegion,
    queryFn: async () => {
      const params = new URLSearchParams();
      if (dayWiseRegion && dayWiseRegion !== "All Regions") {
        params.append("region", dayWiseRegion);
      }

      const response = await fetch(
        `/api/chlorine/day-wise-breakdown?${params.toString()}`,
      );

      if (!response.ok) throw new Error("Failed to fetch day-wise breakdown");
      return response.json();
    },
  });

  // Fetch sensors for clicked day-wise cell
  const { data: dayWiseSensors, isLoading: isLoadingDayWiseSensors } =
    useQuery<{
      success: boolean;
      data: DayWiseSensor[];
      count: number;
    }>({
      queryKey: [
        "/api/chlorine/day-wise-sensors",
        clickedDayWiseCell?.metric,
        clickedDayWiseCell?.days,
        dayWiseRegion,
      ],
      enabled: !!clickedDayWiseCell,
      queryFn: async () => {
        const params = new URLSearchParams();
        if (dayWiseRegion && dayWiseRegion !== "All Regions") {
          params.append("region", dayWiseRegion);
        }

        const response = await fetch(
          `/api/chlorine/day-wise-sensors/${clickedDayWiseCell?.metric}/${clickedDayWiseCell?.days}?${params.toString()}`,
        );

        if (!response.ok) throw new Error("Failed to fetch day-wise sensors");
        return response.json();
      },
    });

  // Fetch division-wise summary
  const { data: divisionSummaryData, isLoading: isLoadingDivisionSummary } =
    useQuery<{
      success: boolean;
      data: DivisionSummary[];
      region: string;
    }>({
      queryKey: [
        "/api/category-data/division-wise-summary",
        divisionWiseRegion,
      ],
      queryFn: async () => {
        const params = new URLSearchParams();
        if (divisionWiseRegion && divisionWiseRegion !== "All Regions") {
          params.append("region", divisionWiseRegion);
        }

        const response = await fetch(
          `/api/category-data/division-wise-summary?${params.toString()}`,
        );

        if (!response.ok)
          throw new Error("Failed to fetch division-wise summary");
        return response.json();
      },
    });

  // Fetch villages for clicked division cell
  const { data: divisionVillages, isLoading: isLoadingDivisionVillages } =
    useQuery<{
      success: boolean;
      data: DivisionVillage[];
      count: number;
    }>({
      queryKey: [
        "/api/category-data/division-villages",
        clickedDivisionCell?.division,
        clickedDivisionCell?.region,
        clickedDivisionCell?.metric,
      ],
      enabled: !!clickedDivisionCell,
      queryFn: async () => {
        const params = new URLSearchParams();
        params.append("division", clickedDivisionCell!.division);
        if (
          clickedDivisionCell?.region &&
          clickedDivisionCell.region !== "All Regions"
        ) {
          params.append("region", clickedDivisionCell.region);
        }
        params.append("metric", clickedDivisionCell!.metric);

        const response = await fetch(
          `/api/category-data/division-villages?${params.toString()}`,
        );

        if (!response.ok) throw new Error("Failed to fetch division villages");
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
      setSelectedRegion("All Regions");
    }
  }, [regionalStats, selectedRegion]);

  // Set initial day-wise region when data loads
  useEffect(() => {
    if (regionalStats && regionalStats.length > 0 && !dayWiseRegion) {
      setDayWiseRegion("All Regions");
    }
  }, [regionalStats, dayWiseRegion]);

  // Calculate totals across all regions
  const totals = useMemo(() => {
    if (!regionalStats || regionalStats.length === 0) {
      return {
        region: "All Regions",
        totalConnected: 0,
        totalOnline: 0,
        onlineWithWater: 0,
        onlineWithWaterChlorineOptimal: 0,
        onlineWithWaterChlorineAbove: 0,
        onlineWithWaterChlorineBelow: 0,
        onlineWithWaterNoChlorineData: 0,
        onlineWithoutWater: 0,
        onlineWithoutWaterChlorineOptimal: 0,
        onlineWithoutWaterChlorineAbove: 0,
        onlineWithoutWaterChlorineBelow: 0,
        totalOffline: 0,
        offlineSince7Days: 0,
        offlineSince30Days: 0,
        offlineSince3Days: 0,
      };
    }

    return regionalStats.reduce(
      (acc, stat) => ({
        region: "All Regions",
        totalConnected: acc.totalConnected + stat.totalConnected,
        totalOnline: acc.totalOnline + stat.totalOnline,
        onlineWithWater: acc.onlineWithWater + stat.onlineWithWater,
        onlineWithWaterChlorineOptimal:
          acc.onlineWithWaterChlorineOptimal +
          stat.onlineWithWaterChlorineOptimal,
        onlineWithWaterChlorineAbove:
          acc.onlineWithWaterChlorineAbove + stat.onlineWithWaterChlorineAbove,
        onlineWithWaterChlorineBelow:
          acc.onlineWithWaterChlorineBelow + stat.onlineWithWaterChlorineBelow,
        onlineWithWaterNoChlorineData:
          acc.onlineWithWaterNoChlorineData +
          stat.onlineWithWaterNoChlorineData,
        onlineWithoutWater: acc.onlineWithoutWater + stat.onlineWithoutWater,
        onlineWithoutWaterChlorineOptimal:
          acc.onlineWithoutWaterChlorineOptimal +
          stat.onlineWithoutWaterChlorineOptimal,
        onlineWithoutWaterChlorineAbove:
          acc.onlineWithoutWaterChlorineAbove +
          stat.onlineWithoutWaterChlorineAbove,
        onlineWithoutWaterChlorineBelow:
          acc.onlineWithoutWaterChlorineBelow +
          stat.onlineWithoutWaterChlorineBelow,
        totalOffline: acc.totalOffline + stat.totalOffline,
        offlineSince7Days: acc.offlineSince7Days + stat.offlineSince7Days,
        offlineSince30Days: acc.offlineSince30Days + stat.offlineSince30Days,
        offlineSince3Days: acc.offlineSince3Days + stat.offlineSince3Days,
      }),
      {
        region: "All Regions",
        totalConnected: 0,
        totalOnline: 0,
        onlineWithWater: 0,
        onlineWithWaterChlorineOptimal: 0,
        onlineWithWaterChlorineAbove: 0,
        onlineWithWaterChlorineBelow: 0,
        onlineWithWaterNoChlorineData: 0,
        onlineWithoutWater: 0,
        onlineWithoutWaterChlorineOptimal: 0,
        onlineWithoutWaterChlorineAbove: 0,
        onlineWithoutWaterChlorineBelow: 0,
        totalOffline: 0,
        offlineSince7Days: 0,
        offlineSince30Days: 0,
        offlineSince3Days: 0,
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
    if (clickedCell.region && clickedCell.region !== "All Regions") {
      params.append("region", clickedCell.region);
    }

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

  // Helper to render horizontal bar chart for a region using Recharts
  const renderRegionBar = (stat: RegionalChlorineStats) => {
    const segments = [
      {
        label: "Connected Sensors",
        statisticType: "connected",
        value: stat.totalConnected,
        color: "#3b82f6",
      },
      {
        label: "Online",
        statisticType: "online",
        value: stat.totalOnline,
        color: "#22c55e",
      },
      {
        label: "Online with Water",
        statisticType: "online-with-water",
        value: stat.onlineWithWater,
        color: "#4ade80",
      },
      {
        label: "Optimal Cl (0.2-0.5)",
        statisticType: "online-with-water-chlorine-optimal",
        value: stat.onlineWithWaterChlorineOptimal,
        color: "#14b8a6",
      },
      {
        label: "Above Cl (>0.5)",
        statisticType: "online-with-water-chlorine-above",
        value: stat.onlineWithWaterChlorineAbove,
        color: "#ef4444",
      },
      {
        label: "Below cl (<0.2)",
        statisticType: "online-with-water-chlorine-below",
        value: stat.onlineWithWaterChlorineBelow,
        color: "#ef4444",
      },
      {
        label: "No Data from Sensor",
        statisticType: "online-with-water-no-chlorine-data",
        value: stat.onlineWithWaterNoChlorineData,
        color: "#9ca3af",
      },
      {
        label: "Offline/Data loss",
        statisticType: "offline",
        value: stat.totalOffline,
        color: "#b91c1c",
      },
      {
        label: "Offline > 3 Days",
        statisticType: "offline-3days",
        value: stat.offlineSince3Days,
        color: "#f59e0b",
      },
      {
        label: "Offline > 7 Days",
        statisticType: "offline-7days",
        value: stat.offlineSince7Days,
        color: "#b91c1c",
      },
      {
        label: "Offline > 30 Days",
        statisticType: "offline-30days",
        value: stat.offlineSince30Days,
        color: "#7f1d1d",
      },
    ];

    // Show all segments including those with value 0
    const chartData = segments;

    return (
      <div className="space-y-4">
        {/* Recharts Horizontal Bar Chart */}
        <div className="w-full" style={{ height: chartData.length * 35 + 50 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              barCategoryGap={0}
              barGap={0}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="label"
                width={165}
                tick={{ fill: "#1f2937", fontSize: 14, fontWeight: "bold" }}
              />
              <Tooltip
                cursor={{ fill: "rgba(0, 0, 0, 0.1)" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white dark:bg-gray-800 p-2 border border-gray-300 dark:border-gray-600 rounded shadow-lg">
                        <p className="font-semibold text-sm">
                          {payload[0].payload.label}
                        </p>
                        <p className="text-sm">Value: {payload[0].value}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Click to open details
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]} cursor="pointer">
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    onClick={() =>
                      handleCellClick(
                        entry.statisticType,
                        stat.region,
                        entry.label,
                      )
                    }
                  />
                ))}
                <LabelList
                  dataKey="value"
                  position="right"
                  style={{ fill: "#374151", fontSize: 12, fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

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

            {/* Main Tabs - Regional Stats and Day-Wise Breakdown */}
            <Tabs
              value={mainTab}
              onValueChange={(val) => {
                setMainTab(val);
                // Clear clicked cells when switching tabs
                if (val === "regional") {
                  setClickedDayWiseCell(null);
                } else {
                  setClickedCell(null);
                }
              }}
              data-testid="main-tabs"
            >
              <TabsList className="mb-6 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-1.5 h-auto gap-2">
                <TabsTrigger 
                  value="regional" 
                  data-testid="main-tab-regional"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 px-6 py-3 rounded-lg font-medium hover:bg-white/50 dark:hover:bg-gray-700/50"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Regional RCA Statistics
                </TabsTrigger>
                <TabsTrigger 
                  value="daywise" 
                  data-testid="main-tab-daywise"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-orange-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 px-6 py-3 rounded-lg font-medium hover:bg-white/50 dark:hover:bg-gray-700/50"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Day-Wise Breakdown
                </TabsTrigger>
                <TabsTrigger
                  value="divisionwise"
                  data-testid="main-tab-divisionwise"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 px-6 py-3 rounded-lg font-medium hover:bg-white/50 dark:hover:bg-gray-700/50"
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Division-Wise Summary
                </TabsTrigger>
              </TabsList>

              {/* Regional Statistics Tab */}
              <TabsContent value="regional">
                <Card data-testid="card-regional-stats" className="border-2 border-blue-200 dark:border-blue-800 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 dark:from-blue-950 dark:via-blue-900 dark:to-blue-950 border-b-2 border-blue-200 dark:border-blue-800">
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-blue-600 rounded-lg shadow-md">
                        <BarChart3 className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-gray-900 dark:text-white">
                          Regional Residual Chlorine Analyzer (RCA) Statistics
                        </div>
                        <div className="text-sm font-normal text-blue-700 dark:text-blue-300 mt-1">
                          Real-time monitoring of chlorine sensors across all regions
                        </div>
                      </div>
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
                      <Tabs
                        value={selectedRegion}
                        onValueChange={setSelectedRegion}
                      >
                        <TabsList className="mb-4">
                          <TabsTrigger
                            key="All Regions"
                            value="All Regions"
                            data-testid="tab-all-regions"
                          >
                            All Regions
                          </TabsTrigger>
                          {regionalStats.map((stat) => (
                            <TabsTrigger
                              key={stat.region}
                              value={stat.region}
                              data-testid={`tab-${stat.region}`}
                            >
                              {stat.region}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                        <TabsContent key="All Regions" value="All Regions">
                          {renderRegionBar(totals)}
                        </TabsContent>
                        {regionalStats.map((stat) => (
                          <TabsContent key={stat.region} value={stat.region}>
                            {renderRegionBar(stat)}
                          </TabsContent>
                        ))}
                      </Tabs>
                    )}
                  </CardContent>
                </Card>

                {/* Detailed Sensor List for Regional Stats */}
                {clickedCell && (
                  <Card className="mt-6" data-testid="card-sensor-details">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Droplet className="h-5 w-5 text-blue-600" />
                        {clickedCell.label} -{" "}
                        {clickedCell.region || "All Regions"}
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
                        <div className="overflow-x-auto max-h-[500px] overflow-y-auto relative">
                          <Table className="relative">
                            <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 z-10">
                              <TableRow className="bg-gray-50 dark:bg-gray-800">
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Circle
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Division
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Sub Division
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Scheme ID
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Scheme Name
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Village
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  ESR Name
                                </TableHead>
                                <TableHead
                                  className="font-bold !px-2 !py-1.5 !h-auto font-sans"
                                  style={{ fontSize: "15px" }}
                                >
                                  Status
                                </TableHead>
                                <TableHead
                                  className="font-bold text-center !px-2 !py-1.5 !h-auto font-sans tabular-nums"
                                  style={{ fontSize: "15px" }}
                                >
                                  Water Supply (
                                  {sensorDetails?.data?.[0]?.water_date_day7
                                    ? formatDate(
                                        sensorDetails.data[0].water_date_day7,
                                      )
                                    : "N/A"}
                                  )
                                </TableHead>
                                <TableHead
                                  className="font-bold text-center !px-2 !py-1.5 !h-auto font-sans tabular-nums"
                                  style={{ fontSize: "15px" }}
                                >
                                  Chlorine (mg/l) (
                                  {sensorDetails?.data?.[0]?.chlorine_date_day_7
                                    ? formatDate(
                                        sensorDetails.data[0]
                                          .chlorine_date_day_7,
                                      )
                                    : "N/A"}
                                  )
                                </TableHead>
                                <TableHead
                                  className="font-bold text-center !px-2 !py-1.5 !h-auto font-sans w-[120px]"
                                  style={{
                                    fontSize: "15px",
                                    position: "sticky",
                                    right: 0,
                                    zIndex: 20,
                                    backgroundColor: "inherit",
                                    borderLeft: "1px solid #e5e7eb",
                                  }}
                                >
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
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.circle}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.division}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.sub_division}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.scheme_id}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.scheme_name}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.village_name}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.esr_name}
                                  </TableCell>
                                  <TableCell
                                    className="!px-2 !py-1.5 font-sans"
                                    style={{ fontSize: "15px" }}
                                  >
                                    <Badge
                                      variant={
                                        sensor.chlorine_status === "Online"
                                          ? "default"
                                          : "destructive"
                                      }
                                      className={
                                        sensor.chlorine_status === "Online"
                                          ? "bg-green-600 font-sans"
                                          : "bg-red-600 font-sans"
                                      }
                                      style={{ fontSize: "15px" }}
                                    >
                                      {sensor.chlorine_status}
                                    </Badge>
                                  </TableCell>
                                  <TableCell
                                    className="text-center !px-2 !py-1.5 font-sans tabular-nums"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.water_value_day7 !== null &&
                                    sensor.water_value_day7 !== undefined
                                      ? Number(sensor.water_value_day7).toFixed(
                                          2,
                                        )
                                      : "N/A"}
                                  </TableCell>
                                  <TableCell
                                    className="text-center !px-2 !py-1.5 font-sans tabular-nums"
                                    style={{ fontSize: "15px" }}
                                  >
                                    {sensor.chlorine_value_7 !== null &&
                                    sensor.chlorine_value_7 !== undefined
                                      ? Number(sensor.chlorine_value_7).toFixed(
                                          2,
                                        )
                                      : "N/A"}
                                  </TableCell>
                                  <TableCell
                                    className="text-center !px-2 !py-1.5 font-sans w-[120px]"
                                    style={{
                                      fontSize: "15px",
                                      position: "sticky",
                                      right: 0,
                                      zIndex: 20,
                                      backgroundColor: "inherit",
                                      borderLeft: "1px solid #e5e7eb",
                                    }}
                                  >
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setSelectedSensor(sensor)}
                                      className="whitespace-nowrap font-sans h-7 px-2 hover:bg-blue-50 dark:hover:bg-blue-900"
                                      style={{ fontSize: "14px" }}
                                      data-testid={`button-view-details-${idx}`}
                                    >
                                      <Eye className="h-3.5 w-3.5 mr-1" />
                                      Details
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
              </TabsContent>

              {/* Day-Wise Breakdown Tab */}
              <TabsContent value="daywise">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-orange-50 via-orange-100 to-orange-50 dark:from-orange-950 dark:via-orange-900 dark:to-orange-950 border-2 border-orange-200 dark:border-orange-800 rounded-xl p-6 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl shadow-lg">
                        <Calendar className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                          Day-Wise Breakdown
                          <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                        </h2>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 leading-relaxed">
                          Track sensors with consecutive days of issues - offline
                          status or chlorine levels outside optimal range (only
                          shows sensors with ongoing problems, not all sensors)
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Region Filter Tabs */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => {
                          setDayWiseRegion("All Regions");
                          setClickedDayWiseCell(null);
                        }}
                        className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                          dayWiseRegion === "All Regions"
                            ? "bg-gradient-to-r from-orange-600 to-orange-700 text-white ring-2 ring-orange-400 scale-105"
                            : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-700 hover:border-orange-300"
                        }`}
                        data-testid="tab-daywise-all-regions"
                      >
                        All Regions
                      </button>
                      {regionalStats.map((stat, index) => {
                        return (
                          <button
                            key={stat.region}
                            onClick={() => {
                              setDayWiseRegion(stat.region);
                              setClickedDayWiseCell(null);
                            }}
                            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                              dayWiseRegion === stat.region
                                ? "bg-gradient-to-r from-orange-600 to-orange-700 text-white ring-2 ring-orange-400 scale-105"
                                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-700 hover:border-orange-300"
                            }`}
                            data-testid={`tab-daywise-${stat.region}`}
                          >
                            {stat.region}{" "}
                            <span className="ml-1.5 bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold">
                              {stat.totalConnected}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg shadow-sm">
                      <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        Note: Numbers shown next to region names represent the total number of connected sensors in that region
                      </p>
                    </div>
                  </div>

                  {isLoadingDayWise ? (
                    <div className="space-y-2">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                    </div>
                  ) : dayWiseData && dayWiseData.data.length > 0 ? (
                    <div className="space-y-4">
                      {/* Summary Section */}
                      <div className="bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl border-2 border-gray-300 dark:border-gray-600 p-6 shadow-2xl">
                        <h3 className="text-base font-bold mb-5 text-gray-900 dark:text-white flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                          Sensors with Consecutive Day Issues – {dayWiseRegion || "All Regions"} (Last 30 Days)
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          {/* Offline Critical */}
                          <div
                            className="group relative bg-gradient-to-br from-red-100 via-red-50 to-white dark:from-red-950/40 dark:via-red-900/20 dark:to-gray-900 
      border-2 border-red-300 dark:border-red-800/60 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-default"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-lg shadow-red-500/50"></div>
                              <span className="text-xs text-gray-700 dark:text-gray-300 font-semibold">
                                Offline
                              </span>
                              <span className="text-xs text-red-700 dark:text-red-400 font-bold bg-red-200 dark:bg-red-900/50 px-2 py-0.5 rounded-full">
                                Critical
                              </span>
                            </div>

                            <div className="text-3xl font-extrabold text-red-700 dark:text-red-400">
                              {dayWiseData.data.reduce(
                                (sum, row) => sum + row.offline,
                                0,
                              )}
                            </div>
                            <div className="absolute top-3 right-3 text-red-200 dark:text-red-900/30 text-4xl">
                              ●
                            </div>
                          </div>

                          {/* Low Chlorine <0.2 */}
                          <div
                            className="group relative bg-gradient-to-br from-orange-100 via-orange-50 to-white dark:from-orange-950/40 dark:via-orange-900/20 dark:to-gray-900
      border-2 border-orange-300 dark:border-orange-800/60 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-default"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <AlertCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                              <span className="text-xs text-gray-700 dark:text-gray-300 font-semibold">
                                &lt;0.2 mg/l
                              </span>
                              <span className="text-xs text-orange-700 dark:text-orange-400 font-bold bg-orange-200 dark:bg-orange-900/50 px-2 py-0.5 rounded-full">
                                Low
                              </span>
                            </div>

                            <div className="text-3xl font-extrabold text-orange-700 dark:text-orange-400">
                              {dayWiseData.data.reduce(
                                (sum, row) => sum + row.below_0_2,
                                0,
                              )}
                            </div>
                            <div className="absolute top-3 right-3 text-orange-200 dark:text-orange-900/30 text-4xl">
                              ⚠
                            </div>
                          </div>

                          {/* High Chlorine >0.5 */}
                          <div
                            className="group relative bg-gradient-to-br from-red-100 via-red-50 to-white dark:from-red-950/40 dark:via-red-900/20 dark:to-gray-900 
      border-2 border-red-300 dark:border-red-800/60 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-default"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-red-600 dark:text-red-400" />
                              <span className="text-xs text-gray-700 dark:text-gray-300 font-semibold">
                                &gt;0.5 mg/l
                              </span>
                              <span className="text-xs text-red-700 dark:text-red-400 font-bold bg-red-200 dark:bg-red-900/50 px-2 py-0.5 rounded-full">
                                High
                              </span>
                            </div>

                            <div className="text-3xl font-extrabold text-red-700 dark:text-red-400">
                              {dayWiseData.data.reduce(
                                (sum, row) => sum + row.above_0_5,
                                0,
                              )}
                            </div>
                            <div className="absolute top-3 right-3 text-red-200 dark:text-red-900/30 text-4xl">
                              ▲
                            </div>
                          </div>

                          {/* Optimal Chlorine 0.2–0.5 */}
                          <div
                            className="group relative bg-gradient-to-br from-green-100 via-green-50 to-white dark:from-green-950/40 dark:via-green-900/20 dark:to-gray-900 
      border-2 border-green-300 dark:border-green-800/60 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-default"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                              <span className="text-xs text-gray-700 dark:text-gray-300 font-semibold">
                                0.2–0.5 mg/l
                              </span>
                              <span className="text-xs text-green-700 dark:text-green-400 font-bold bg-green-200 dark:bg-green-900/50 px-2 py-0.5 rounded-full">
                                Optimal
                              </span>
                            </div>

                            <div className="text-3xl font-extrabold text-green-700 dark:text-green-400">
                              {dayWiseData.data.reduce(
                                (sum, row) => sum + row.optimal_0_2_0_5,
                                0,
                              )}
                            </div>
                            <div className="absolute top-3 right-3 text-green-200 dark:text-green-900/30 text-4xl">
                              ✓
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Timeline Table */}
                      <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden max-w-8xl">
                        {/* Header */}
                        <div className="grid grid-cols-[160px_200px_200px_200px_200px] gap-12 px-8 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 font-semibold text-xs">
                          <div className="text-gray-700 dark:text-gray-300">
                            Consecutive Days
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            Offline
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <span className="text-orange-500 text-sm">⚠</span>
                            &lt;0.2 mg/l
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <span className="text-red-600 text-sm">▲</span>
                            &gt;0.5 mg/l
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <span className="text-green-600 text-sm">✓</span>
                            0.2-0.5 mg/l
                          </div>
                        </div>

                        {/* Timeline Rows */}
                        <div className="max-h-[400px] overflow-y-auto">
                          {dayWiseData.data.map((row, index) => {
                            const maxValue = Math.max(
                              ...dayWiseData.data.flatMap((r) => [
                                r.offline,
                                r.below_0_2,
                                r.above_0_5,
                                r.optimal_0_2_0_5,
                              ]),
                            );

                            return (
                              <div
                                key={row.days}
                                className={`grid grid-cols-[160px_250px_250px_250px_250px] gap-3 px-4 py-1.5 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
                                  index % 2 === 0
                                    ? "bg-white dark:bg-gray-900"
                                    : "bg-gray-50/30 dark:bg-gray-800/30"
                                }`}
                                data-testid={`row-day-${row.days}`}
                              >
                                {/* Timeline Column */}
                                <div className="flex items-center gap-2 relative">
                                  {/* Vertical Line */}
                                  {index !== dayWiseData.data.length - 1 && (
                                    <div className="absolute left-[7px] top-5 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                                  )}

                                  {/* Circle Dot */}
                                  <div className="w-4 h-4 rounded-full border-2 border-gray-400 dark:border-gray-500 bg-white dark:bg-gray-900 flex items-center justify-center z-10"></div>

                                  {/* Day Number and Badge */}
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                        {row.days}
                                      </span>
                                    </div>
                                    <span className="text-xs text-red-600 dark:text-red-400 font-medium">
                                      Critical
                                    </span>
                                  </div>
                                </div>

                                {/* Offline Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {row.offline}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() => {
                                      if (row.offline > 0) {
                                        setClickedDayWiseCell({
                                          metric: "offline",
                                          days: row.days,
                                          label: `Offline for ${row.days} day${row.days > 1 ? "s" : ""}`,
                                        });
                                      }
                                    }}
                                    data-testid={`badge-offline-${row.days}`}
                                  >
                                    <div
                                      className="h-full bg-red-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (row.offline / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>

                                {/* Below 0.2 Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {row.below_0_2}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() => {
                                      if (row.below_0_2 > 0) {
                                        setClickedDayWiseCell({
                                          metric: "below_0_2",
                                          days: row.days,
                                          label: `Chlorine <0.2 for ${row.days} day${row.days > 1 ? "s" : ""}`,
                                        });
                                      }
                                    }}
                                    data-testid={`badge-below-${row.days}`}
                                  >
                                    <div
                                      className="h-full bg-orange-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (row.below_0_2 / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>

                                {/* Above 0.5 Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {row.above_0_5}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() => {
                                      if (row.above_0_5 > 0) {
                                        setClickedDayWiseCell({
                                          metric: "above_0_5",
                                          days: row.days,
                                          label: `Chlorine >0.5 for ${row.days} day${row.days > 1 ? "s" : ""}`,
                                        });
                                      }
                                    }}
                                    data-testid={`badge-above-${row.days}`}
                                  >
                                    <div
                                      className="h-full bg-red-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (row.above_0_5 / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>

                                {/* Optimal 0.2-0.5 Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {row.optimal_0_2_0_5}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() => {
                                      if (row.optimal_0_2_0_5 > 0) {
                                        setClickedDayWiseCell({
                                          metric: "optimal_0_2_0_5",
                                          days: row.days,
                                          label: `Chlorine 0.2-0.5 (Optimal) for ${row.days} day${row.days > 1 ? "s" : ""}`,
                                        });
                                      }
                                    }}
                                    data-testid={`badge-optimal-${row.days}`}
                                  >
                                    <div
                                      className="h-full bg-green-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (row.optimal_0_2_0_5 / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Droplet className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        No data available
                      </p>
                    </div>
                  )}
                </div>

                {/* Day-Wise Sensor Details */}
                {clickedDayWiseCell && (
                  <Card
                    className="mt-6"
                    data-testid="card-daywise-sensor-details"
                  >
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Droplet className="h-5 w-5 text-blue-600" />
                        {clickedDayWiseCell.label} -{" "}
                        {dayWiseRegion || "All Regions"}
                        <Badge variant="secondary" className="ml-2">
                          {dayWiseSensors?.count || 0} sensors
                        </Badge>
                      </CardTitle>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => {
                            const params = new URLSearchParams();
                            if (
                              dayWiseRegion &&
                              dayWiseRegion !== "All Regions"
                            ) {
                              params.append("region", dayWiseRegion);
                            }
                            const url = `/api/chlorine/day-wise-sensors-export/${clickedDayWiseCell.metric}/${clickedDayWiseCell.days}?${params.toString()}`;
                            window.open(url, "_blank");
                          }}
                          variant="outline"
                          size="sm"
                          data-testid="button-download-daywise-excel"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Export to Excel
                        </Button>
                        <Button
                          onClick={() => setClickedDayWiseCell(null)}
                          variant="outline"
                          size="sm"
                          data-testid="button-close-daywise-details"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {isLoadingDayWiseSensors ? (
                        <div className="space-y-2">
                          <Skeleton className="h-12 w-full" />
                          <Skeleton className="h-12 w-full" />
                          <Skeleton className="h-12 w-full" />
                        </div>
                      ) : dayWiseSensors && dayWiseSensors.data.length > 0 ? (
                        <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                          <Table>
                            <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 z-10">
                              <TableRow className="bg-gray-50 dark:bg-gray-800">
                                <TableHead className="font-bold !px-3 !py-2">
                                  Region
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2">
                                  Scheme ID
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2">
                                  Scheme Name
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2">
                                  Village
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2">
                                  ESR Name
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2">
                                  Status
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2 text-center">
                                  Latest Chlorine (mg/l)
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2 text-center">
                                  Latest Date
                                </TableHead>
                                <TableHead className="font-bold !px-3 !py-2 text-center">
                                  Consecutive Days
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {dayWiseSensors.data.map((sensor, index) => (
                                <TableRow
                                  key={`${sensor.scheme_id}-${sensor.village_name}-${sensor.esr_name}-${index}`}
                                  className="hover:bg-gray-50 dark:hover:bg-gray-800"
                                  data-testid={`row-daywise-sensor-${index}`}
                                >
                                  <TableCell className="!px-3 !py-2">
                                    {sensor.region}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2">
                                    {sensor.scheme_id}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2">
                                    {sensor.scheme_name}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2">
                                    {sensor.village_name}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2">
                                    {sensor.esr_name}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2">
                                    <Badge
                                      variant={
                                        sensor.chlorine_status === "Online"
                                          ? "default"
                                          : "destructive"
                                      }
                                    >
                                      {sensor.chlorine_status}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2 text-center tabular-nums">
                                    {sensor.latest_chlorine_value !== null &&
                                    sensor.latest_chlorine_value !== undefined
                                      ? Number(
                                          sensor.latest_chlorine_value,
                                        ).toFixed(2)
                                      : "N/A"}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2 text-center">
                                    {formatDate(sensor.latest_chlorine_date)}
                                  </TableCell>
                                  <TableCell className="!px-3 !py-2 text-center">
                                    <Badge variant="secondary">
                                      {sensor.consecutive_days} day
                                      {sensor.consecutive_days > 1 ? "s" : ""}
                                    </Badge>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      ) : (
                        <p className="text-center text-gray-500 py-4">
                          No sensors found
                        </p>
                      )}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Division-Wise Summary Tab */}
              <TabsContent value="divisionwise">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-green-50 via-green-100 to-green-50 dark:from-green-950 dark:via-green-900 dark:to-green-950 border-2 border-green-200 dark:border-green-800 rounded-xl p-6 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-br from-green-600 to-green-700 rounded-xl shadow-lg">
                        <Building2 className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                          Division-Wise Water Infrastructure Summary
                          <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                        </h2>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 leading-relaxed">
                          View water supply and LPCD metrics grouped by division.
                          Click any number to see village details.
                        </p>
                        <div className="flex items-center gap-2 mt-3 bg-white/50 dark:bg-gray-800/50 px-3 py-2 rounded-lg inline-flex">
                          <AlertCircle className="h-4 w-4 text-green-700 dark:text-green-400" />
                          <p className="text-xs text-green-700 dark:text-green-300 font-medium">
                            Numbers in parentheses () beside divisions represent total village count
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Region Filter Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        setDivisionWiseRegion("All Regions");
                        setClickedDivisionCell(null);
                      }}
                      className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                        divisionWiseRegion === "All Regions"
                          ? "bg-gradient-to-r from-green-600 to-green-700 text-white ring-2 ring-green-400 scale-105"
                          : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-700 hover:border-green-300"
                      }`}
                      data-testid="tab-divisionwise-all-regions"
                    >
                      All Regions
                    </button>
                    {regionalStats.map((stat) => (
                      <button
                        key={stat.region}
                        onClick={() => {
                          setDivisionWiseRegion(stat.region);
                          setClickedDivisionCell(null);
                        }}
                        className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                          divisionWiseRegion === stat.region
                            ? "bg-gradient-to-r from-green-600 to-green-700 text-white ring-2 ring-green-400 scale-105"
                            : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-700 hover:border-green-300"
                        }`}
                        data-testid={`tab-divisionwise-${stat.region}`}
                      >
                        {stat.region}
                      </button>
                    ))}
                  </div>

                  {isLoadingDivisionSummary ? (
                    <div className="space-y-2">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                    </div>
                  ) : divisionSummaryData &&
                    divisionSummaryData.data.length > 0 ? (
                    <div className="space-y-4">
                      {/* Division Summary with Progress Bars */}
                      <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden max-w-6xl">
                        {/* Header */}
                        <div className="grid grid-cols-[200px_200px_200px_200px_200px] gap-3 px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 font-semibold text-xs">
                          <div className="text-gray-700 dark:text-gray-300">
                            Division
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            With Water
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            No Water
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            &gt;55 LPCD
                          </div>
                          <div className="text-center text-gray-700 dark:text-gray-300 flex items-center justify-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                            &lt;55 LPCD
                          </div>
                        </div>

                        {/* Division Rows */}
                        <div className="max-h-[600px] overflow-y-auto">
                          {divisionSummaryData.data.map((division, index) => {
                            const maxValue = Math.max(
                              ...divisionSummaryData.data.flatMap((d) => [
                                d.villagesWithWater,
                                d.villagesNoWater,
                                d.villagesAbove55,
                                d.villagesBelow55,
                              ]),
                            );

                            return (
                              <div
                                key={`${division.region}-${division.division}-${index}`}
                                className={`grid grid-cols-[200px_200px_200px_200px_200px] gap-3 px-4 py-2 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
                                  index % 2 === 0
                                    ? "bg-white dark:bg-gray-900"
                                    : "bg-gray-50/30 dark:bg-gray-800/30"
                                }`}
                                data-testid={`row-division-${index}`}
                              >
                                {/* Division Name */}
                                <div className="flex items-center gap-2">
                                  <div className="font-medium text-sm text-gray-900 dark:text-white">
                                    {division.division}
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    ({division.totalVillages})
                                  </span>
                                </div>

                                {/* With Water Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {division.villagesWithWater}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() =>
                                      division.villagesWithWater > 0 &&
                                      setClickedDivisionCell({
                                        division: division.division,
                                        region: division.region,
                                        metric: "withWater",
                                        label: `Villages with Water in ${division.division}`,
                                      })
                                    }
                                    data-testid={`button-withwater-${index}`}
                                  >
                                    <div
                                      className="h-full bg-green-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (division.villagesWithWater / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>

                                {/* No Water Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {division.villagesNoWater}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() =>
                                      division.villagesNoWater > 0 &&
                                      setClickedDivisionCell({
                                        division: division.division,
                                        region: division.region,
                                        metric: "noWater",
                                        label: `Villages without Water in ${division.division}`,
                                      })
                                    }
                                    data-testid={`button-nowater-${index}`}
                                  >
                                    <div
                                      className="h-full bg-red-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (division.villagesNoWater / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>

                                {/* Above 55 LPCD Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {division.villagesAbove55}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() =>
                                      division.villagesAbove55 > 0 &&
                                      setClickedDivisionCell({
                                        division: division.division,
                                        region: division.region,
                                        metric: "above55",
                                        label: `Villages >55 LPCD in ${division.division}`,
                                      })
                                    }
                                    data-testid={`button-above55-${index}`}
                                  >
                                    <div
                                      className="h-full bg-blue-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (division.villagesAbove55 / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>

                                {/* Below 55 LPCD Progress Bar */}
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                                    {division.villagesBelow55}
                                  </span>
                                  <div
                                    className="flex-1 h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() =>
                                      division.villagesBelow55 > 0 &&
                                      setClickedDivisionCell({
                                        division: division.division,
                                        region: division.region,
                                        metric: "below55",
                                        label: `Villages <55 LPCD in ${division.division}`,
                                      })
                                    }
                                    data-testid={`button-below55-${index}`}
                                  >
                                    <div
                                      className="h-full bg-orange-500 rounded-full transition-all"
                                      style={{
                                        width: `${maxValue > 0 ? (division.villagesBelow55 / maxValue) * 100 : 0}%`,
                                      }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Village Details Card - shown when a cell is clicked */}
                      {clickedDivisionCell && (
                        <Card className="border-2 border-blue-200 dark:border-blue-800">
                          <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                            <div className="flex items-center justify-between">
                              <CardTitle className="flex items-center gap-2">
                                <Droplet className="h-5 w-5 text-blue-600" />
                                {clickedDivisionCell.label}
                              </CardTitle>
                              <div className="flex items-center gap-2">
                                {divisionVillages &&
                                  divisionVillages.data.length > 0 && (
                                    <button
                                      onClick={() => {
                                        const region =
                                          clickedDivisionCell.region ===
                                          "All Regions"
                                            ? ""
                                            : clickedDivisionCell.region;
                                        window.open(
                                          `/api/category-data/division-villages/export?division=${clickedDivisionCell.division}&region=${region}&metric=${clickedDivisionCell.metric}`,
                                          "_blank",
                                        );
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors text-sm font-medium"
                                      data-testid="button-export-villages-excel"
                                    >
                                      <FileDown className="h-3.5 w-3.5" />
                                      Excel
                                    </button>
                                  )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setClickedDivisionCell(null)}
                                  className="hover:bg-blue-100 dark:hover:bg-blue-900/30"
                                  data-testid="button-close-division-details"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                            {isLoadingDivisionVillages ? (
                              <div className="space-y-2">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                              </div>
                            ) : divisionVillages &&
                              divisionVillages.data.length > 0 ? (
                              <div className="overflow-x-auto">
                                <Table>
                                  <TableHeader>
                                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                                      <TableHead className="font-bold !px-3 !py-2">
                                        Village Name
                                      </TableHead>
                                      <TableHead className="font-bold !px-3 !py-2">
                                        Scheme Name
                                      </TableHead>
                                      <TableHead className="font-bold !px-3 !py-2">
                                        Block
                                      </TableHead>
                                      <TableHead className="font-bold !px-3 !py-2 text-center">
                                        Population
                                      </TableHead>
                                      <TableHead className="font-bold !px-3 !py-2 text-center">
                                        LPCD
                                        {divisionVillages.data[0]
                                          ?.lpcd_date_day7
                                          ? ` (${formatDate(divisionVillages.data[0].lpcd_date_day7)})`
                                          : ""}
                                      </TableHead>
                                      <TableHead className="font-bold !px-3 !py-2 text-center">
                                        Water Supply (LL)
                                        {divisionVillages.data[0]
                                          ?.water_date_day7
                                          ? ` (${formatDate(divisionVillages.data[0].water_date_day7)})`
                                          : ""}
                                      </TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {divisionVillages.data.map(
                                      (village, idx) => (
                                        <TableRow
                                          key={`${village.scheme_id}-${village.village_name}-${idx}`}
                                          className="hover:bg-gray-50 dark:hover:bg-gray-800"
                                          data-testid={`row-division-village-${idx}`}
                                        >
                                          <TableCell className="!px-3 !py-2 font-medium">
                                            {village.village_name}
                                          </TableCell>
                                          <TableCell className="!px-3 !py-2">
                                            {village.scheme_name}
                                          </TableCell>
                                          <TableCell className="!px-3 !py-2">
                                            {village.block}
                                          </TableCell>
                                          <TableCell className="!px-3 !py-2 text-center tabular-nums">
                                            {village.population?.toLocaleString() ||
                                              "N/A"}
                                          </TableCell>
                                          <TableCell className="!px-3 !py-2 text-center tabular-nums">
                                            <Badge
                                              variant={
                                                village.lpcd_value_day7 &&
                                                village.lpcd_value_day7 >= 55
                                                  ? "default"
                                                  : "destructive"
                                              }
                                              className={
                                                village.lpcd_value_day7 &&
                                                village.lpcd_value_day7 >= 55
                                                  ? "bg-blue-600"
                                                  : "bg-orange-600"
                                              }
                                            >
                                              {village.lpcd_value_day7 !==
                                                null &&
                                              village.lpcd_value_day7 !==
                                                undefined
                                                ? Number(
                                                    village.lpcd_value_day7,
                                                  ).toFixed(2)
                                                : "N/A"}
                                            </Badge>
                                          </TableCell>
                                          <TableCell className="!px-3 !py-2 text-center tabular-nums">
                                            <Badge
                                              variant={
                                                village.water_value_day7 &&
                                                village.water_value_day7 > 0
                                                  ? "default"
                                                  : "destructive"
                                              }
                                              className={
                                                village.water_value_day7 &&
                                                village.water_value_day7 > 0
                                                  ? "bg-green-600"
                                                  : "bg-red-600"
                                              }
                                            >
                                              {village.water_value_day7 &&
                                              village.water_value_day7 > 0
                                                ? Number(
                                                    village.water_value_day7,
                                                  ).toFixed(2)
                                                : "No Water"}
                                            </Badge>
                                          </TableCell>
                                        </TableRow>
                                      ),
                                    )}
                                  </TableBody>
                                </Table>
                              </div>
                            ) : (
                              <p className="text-center text-gray-500 py-4">
                                No villages found for this category
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="pt-6">
                        <p className="text-center text-gray-500 py-8">
                          No division data available for {divisionWiseRegion}
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* 7-Day History Modal */}
      {selectedSensor && (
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
              </DialogDescription>
            </DialogHeader>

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
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
};

export default DetailedChlorinePage;

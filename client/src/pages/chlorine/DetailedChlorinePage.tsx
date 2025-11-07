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
import { Droplet, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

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
}

const DetailedChlorinePage = () => {
  const { toast } = useToast();

  // Fetch regional chlorine statistics
  const {
    data: regionalStats = [],
    isLoading,
    error,
    refetch,
  } = useQuery<RegionalChlorineStats[]>({
    queryKey: ["/api/chlorine/regional-stats"],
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
      }
    );
  }, [regionalStats]);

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
                    Regional breakdown of chlorine sensor connectivity and status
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
                            Offline 7+ Days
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
                            <TableCell className="font-semibold" data-testid={`text-region-name-${index}`}>
                              {stat.region}
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-connected-${index}`}>
                              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                {stat.totalConnected}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-online-${index}`}>
                              <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                {stat.totalOnline}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-online-water-${index}`}>
                              <Badge variant="secondary" className="bg-green-50 text-green-700 dark:bg-green-900/50 dark:text-green-300">
                                {stat.onlineWithWater}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-online-no-water-${index}`}>
                              <Badge variant="secondary" className="bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300">
                                {stat.onlineWithoutWater}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-offline-${index}`}>
                              <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                                {stat.totalOffline}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-offline-water-${index}`}>
                              <Badge variant="secondary" className="bg-green-50 text-green-700 dark:bg-green-900/50 dark:text-green-300">
                                {stat.offlineWithWater}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-offline-no-water-${index}`}>
                              <Badge variant="secondary" className="bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300">
                                {stat.offlineWithoutWater}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-offline-7days-${index}`}>
                              <Badge variant="destructive" className="bg-red-600 text-white dark:bg-red-700">
                                {stat.offlineSince7Days}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center" data-testid={`text-offline-3days-${index}`}>
                              <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                                {stat.offlineSince3Days}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                        
                        {/* Totals Row */}
                        <TableRow className="bg-blue-100 dark:bg-blue-900/40 font-bold border-t-2 border-blue-300">
                          <TableCell className="font-bold text-lg" data-testid="text-total-label">
                            TOTAL
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-connected">
                            <Badge className="bg-blue-600 text-white dark:bg-blue-700 font-bold text-base">
                              {totals.totalConnected}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-online">
                            <Badge className="bg-green-600 text-white dark:bg-green-700 font-bold text-base">
                              {totals.totalOnline}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-online-water">
                            <Badge className="bg-green-500 text-white dark:bg-green-600 font-bold text-base">
                              {totals.onlineWithWater}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-online-no-water">
                            <Badge className="bg-orange-500 text-white dark:bg-orange-600 font-bold text-base">
                              {totals.onlineWithoutWater}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-offline">
                            <Badge className="bg-red-600 text-white dark:bg-red-700 font-bold text-base">
                              {totals.totalOffline}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-offline-water">
                            <Badge className="bg-green-500 text-white dark:bg-green-600 font-bold text-base">
                              {totals.offlineWithWater}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-offline-no-water">
                            <Badge className="bg-orange-500 text-white dark:bg-orange-600 font-bold text-base">
                              {totals.offlineWithoutWater}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-offline-7days">
                            <Badge className="bg-red-700 text-white dark:bg-red-800 font-bold text-base">
                              {totals.offlineSince7Days}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center" data-testid="text-total-offline-3days">
                            <Badge className="bg-amber-600 text-white dark:bg-amber-700 font-bold text-base">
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
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DetailedChlorinePage;

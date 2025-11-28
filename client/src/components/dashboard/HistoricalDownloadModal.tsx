import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { Download, CalendarIcon, FileSpreadsheet, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface HistoricalDownloadModalProps {
  selectedRegion: string;
}

export default function HistoricalDownloadModal({
  selectedRegion,
}: HistoricalDownloadModalProps) {
  const [open, setOpen] = useState(false);
  const [downloadType, setDownloadType] = useState<"latest" | "historical">("latest");
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [isDownloading, setIsDownloading] = useState(false);
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);
  const { toast } = useToast();

  const regions = [
    "all",
    "Nagpur",
    "Amravati",
    "Nashik",
    "Pune",
    "Konkan",
    "Chhatrapati Sambhajinagar",
  ];

  const [region, setRegion] = useState(selectedRegion || "all");

  useEffect(() => {
    setRegion(selectedRegion || "all");
  }, [selectedRegion]);

  const handleStartDateSelect = (date: Date | undefined) => {
    setStartDate(date);
    setShowStartCalendar(false);
  };

  const handleEndDateSelect = (date: Date | undefined) => {
    setEndDate(date);
    setShowEndCalendar(false);
  };

  const handleDownload = async () => {
    try {
      setIsDownloading(true);

      if (downloadType === "historical") {
        if (!startDate || !endDate) {
          toast({
            title: "Date Range Required",
            description: "Please select both start and end dates for historical data download.",
            variant: "destructive",
          });
          setIsDownloading(false);
          return;
        }

        if (startDate > endDate) {
          toast({
            title: "Invalid Date Range",
            description: "Start date cannot be after end date.",
            variant: "destructive",
          });
          setIsDownloading(false);
          return;
        }
      }

      toast({
        title: "Preparing Download",
        description: `Gathering ${downloadType === "latest" ? "latest" : "historical"} ESR data...`,
      });

      let url = "";
      if (downloadType === "latest") {
        url = `/api/combined-esr-download/latest?region=${region}`;
      } else {
        const formattedStartDate = format(startDate!, "yyyy-MM-dd");
        const formattedEndDate = format(endDate!, "yyyy-MM-dd");
        url = `/api/combined-esr-download/historical?startDate=${formattedStartDate}&endDate=${formattedEndDate}&region=${region}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to download file");
      }

      const blob = await response.blob();
      const contentDisposition = response.headers.get("Content-Disposition");
      let filename = downloadType === "latest" 
        ? `esr_combined_latest_${region}_${format(new Date(), "yyyy-MM-dd")}.xlsx`
        : `esr_combined_historical_${region}_${format(startDate!, "yyyy-MM-dd")}_to_${format(endDate!, "yyyy-MM-dd")}.xlsx`;
      
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match) {
          filename = match[1];
        }
      }

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

      toast({
        title: "Download Complete",
        description: `ESR combined data has been exported successfully.`,
      });

      setOpen(false);
    } catch (error) {
      console.error("Download failed:", error);
      toast({
        title: "Download Failed",
        description: "There was an error downloading the data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="border-green-300 hover:bg-green-50 transition-all text-xs sm:text-sm shadow-sm"
          data-testid="btn-historical-download"
        >
          <FileSpreadsheet className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          ESR Data
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-blue-600" />
            Download ESR Combined Data
          </DialogTitle>
          <DialogDescription>
            Download combined Water Consumption, Chlorine, and Pressure data at ESR level.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="space-y-3">
            <Label className="text-sm font-medium">Data Type</Label>
            <RadioGroup
              value={downloadType}
              onValueChange={(value) => setDownloadType(value as "latest" | "historical")}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center space-x-3 border rounded-lg p-3 hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="latest" id="latest" data-testid="radio-latest" />
                <Label htmlFor="latest" className="cursor-pointer flex-1">
                  <div className="font-medium">Latest Data (Day 7)</div>
                  <div className="text-xs text-gray-500">
                    Most recent values for water consumption, chlorine, and pressure
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 border rounded-lg p-3 hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="historical" id="historical" data-testid="radio-historical" />
                <Label htmlFor="historical" className="cursor-pointer flex-1">
                  <div className="font-medium">Historical Data (Date Range)</div>
                  <div className="text-xs text-gray-500">
                    Historical records from selected date range
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Region Filter</Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="w-full" data-testid="select-region">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((r) => (
                  <SelectItem key={r} value={r} data-testid={`option-region-${r}`}>
                    {r === "all" ? "All Regions" : r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {downloadType === "historical" && (
            <div className="space-y-4">
              <Label className="text-sm font-medium">Date Range</Label>
              
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label className="text-xs text-gray-500">Start Date</Label>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowStartCalendar(!showStartCalendar);
                      setShowEndCalendar(false);
                    }}
                    className={cn(
                      "w-full justify-between text-left font-normal",
                      !startDate && "text-muted-foreground"
                    )}
                    data-testid="btn-start-date"
                  >
                    <span className="flex items-center">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "dd MMM yyyy") : "Pick start date"}
                    </span>
                    {showStartCalendar ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                  {showStartCalendar && (
                    <div className="border rounded-lg p-2 bg-white shadow-sm">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={handleStartDateSelect}
                        className="rounded-md"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-xs text-gray-500">End Date</Label>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowEndCalendar(!showEndCalendar);
                      setShowStartCalendar(false);
                    }}
                    className={cn(
                      "w-full justify-between text-left font-normal",
                      !endDate && "text-muted-foreground"
                    )}
                    data-testid="btn-end-date"
                  >
                    <span className="flex items-center">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, "dd MMM yyyy") : "Pick end date"}
                    </span>
                    {showEndCalendar ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                  {showEndCalendar && (
                    <div className="border rounded-lg p-2 bg-white shadow-sm">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={handleEndDateSelect}
                        className="rounded-md"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-700">
            <div className="font-medium mb-1">Data Included:</div>
            <ul className="list-disc list-inside space-y-0.5">
              <li>Water Consumption (water_value_day7 / historical water_value)</li>
              <li>Chlorine Level (chlorine_value_7 / historical chlorine_value)</li>
              <li>Pressure Reading (pressure_value_7 / historical pressure_value)</li>
            </ul>
            <div className="mt-2 text-gray-600">
              Data is matched by ESR hierarchy: Region → Circle → Division → Sub Division → Block → Scheme → Village → ESR
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setOpen(false)} data-testid="btn-cancel">
            Cancel
          </Button>
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            className="bg-blue-600 hover:bg-blue-700"
            data-testid="btn-download-esr"
          >
            {isDownloading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Downloading...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Download Excel
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

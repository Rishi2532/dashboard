import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/dashboard/header";
import { useQuery } from "@tanstack/react-query";
import {
  Droplets,
  Gauge,
  Waves,
  Building2,
  Home,
  Cpu,
  Users,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  MapPin,
  FileText,
  GitBranchPlus,
} from "lucide-react";

interface RegionSummary {
  flow_meter_integrated?: number;
  rca_integrated?: number;
  pressure_transmitter_integrated?: number;
  total_villages_integrated?: number;
  total_esr_integrated?: number;
}

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: regionSummary } = useQuery<RegionSummary>({
    queryKey: ["/api/regions/summary"],
  });

  const flowMeters = Number(regionSummary?.flow_meter_integrated) || 0;
  const chlorineAnalyzers = Number(regionSummary?.rca_integrated) || 0;
  const pressureTransmitters = Number(regionSummary?.pressure_transmitter_integrated) || 0;
  const totalSensors = flowMeters + chlorineAnalyzers + pressureTransmitters;
  const villages = regionSummary?.total_villages_integrated || 0;
  const esrs = regionSummary?.total_esr_integrated || 0;

  const sliderImages = [
    {
      id: 1,
      title: "Jal Jeevan Mission - Har Ghar Jal",
      subtitle: "Ensuring safe drinking water to every rural household in Maharashtra",
      gradient: "from-blue-600 via-blue-700 to-blue-900",
    },
    {
      id: 2,
      title: "Smart Water Monitoring",
      subtitle: "Real-time IoT sensor network across all districts",
      gradient: "from-teal-600 via-teal-700 to-emerald-900",
    },
    {
      id: 3,
      title: "Water Quality Assurance",
      subtitle: "Continuous chlorine and pressure monitoring for safe water supply",
      gradient: "from-cyan-600 via-blue-700 to-indigo-900",
    },
    {
      id: 4,
      title: "Village-Level Coverage",
      subtitle: "Connecting rural Maharashtra with modern water infrastructure",
      gradient: "from-emerald-600 via-teal-700 to-cyan-900",
    },
    {
      id: 5,
      title: "Data-Driven Governance",
      subtitle: "Transparent monitoring and analytics for effective water management",
      gradient: "from-indigo-600 via-purple-700 to-blue-900",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const stats = [
    { icon: Cpu, value: totalSensors.toLocaleString(), label: "IoT Sensors Deployed", color: "bg-blue-500" },
    { icon: Home, value: villages.toLocaleString(), label: "Villages Covered", color: "bg-emerald-500" },
    { icon: Building2, value: esrs.toLocaleString(), label: "ESRs Monitored", color: "bg-purple-500" },
    { icon: Users, value: "27.9L+", label: "Households Served", color: "bg-orange-500" },
  ];

  const quickLinks = [
    { icon: BarChart3, title: "Dashboard", path: "/dashboard", color: "bg-blue-600" },
    { icon: GitBranchPlus, title: "Schemes", path: "/schemes", color: "bg-teal-600" },
    { icon: MapPin, title: "Regions", path: "/regions", color: "bg-green-600" },
    { icon: FileText, title: "Reports", path: "/reports", color: "bg-purple-600" },
  ];

  const deviceStats = [
    { icon: Waves, name: "Flow Meters", count: flowMeters.toLocaleString(), color: "bg-blue-100 text-blue-700" },
    { icon: Droplets, name: "Chlorine Analysers", count: chlorineAnalyzers.toLocaleString(), color: "bg-green-100 text-green-700" },
    { icon: Gauge, name: "Pressure Transmitters", count: pressureTransmitters.toLocaleString(), color: "bg-purple-100 text-purple-700" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Image Slider */}
      <section className="relative h-[300px] md:h-[400px] overflow-hidden" data-testid="image-slider">
        {sliderImages.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M0%2040L40%200H20L0%2020M40%2040V20L20%2040%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
            </div>
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
              <div className="flex items-center gap-2 mb-4">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 max-w-4xl">
                {slide.title}
              </h2>
              <p className="text-white/90 text-sm md:text-lg max-w-2xl">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-2 rounded-full transition-colors z-20"
          data-testid="slider-prev"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-2 rounded-full transition-colors z-20"
          data-testid="slider-next"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
              data-testid={`slider-dot-${index}`}
            />
          ))}
        </div>
      </section>

      {/* Overview Stats Cards */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="border shadow-sm hover:shadow-md transition-shadow" data-testid={`stat-card-${index}`}>
                <CardContent className="p-4 md:p-6 text-center">
                  <div className={`inline-flex p-3 rounded-full ${stat.color} mb-3`}>
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-600 rounded"></span>
            Quick Links
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickLinks.map((link, index) => (
              <button
                key={index}
                onClick={() => setLocation(link.path)}
                className="flex items-center gap-3 p-4 bg-white rounded-lg border hover:shadow-md transition-all group"
                data-testid={`quick-link-${link.title.toLowerCase()}`}
              >
                <div className={`p-2 rounded-lg ${link.color}`}>
                  <link.icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-gray-700 group-hover:text-gray-900">{link.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* IoT Sensors Overview */}
      <section className="py-8 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-teal-600 rounded"></span>
            Connected Sensors on IoT Platform
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deviceStats.map((device, index) => (
              <div key={index} className={`flex items-center gap-4 p-4 rounded-lg ${device.color}`} data-testid={`device-stat-${index}`}>
                <device.icon className="w-8 h-8" />
                <div>
                  <div className="text-2xl font-bold">{device.count}</div>
                  <div className="text-sm opacity-80">{device.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/jal-jeevan-mission-logo.png"
                alt="Jal Jeevan Mission"
                className="h-10 brightness-0 invert"
              />
              <div>
                <div className="font-semibold text-sm">SWSM Maharashtra</div>
                <div className="text-xs text-gray-400">IoT Water Monitoring Platform</div>
              </div>
            </div>
            <div className="text-center text-xs text-gray-400">
              State Water and Sanitation Mission | Government of Maharashtra
            </div>
            <div className="text-xs text-gray-400">
              Powered by <span className="text-white font-medium">CSTECH AI</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Shield, LogIn } from "lucide-react";
import {
  Droplets,
  Activity,
  Gauge,
  Waves,
  ChevronLeft,
  ChevronRight,
  Building2,
  Home,
  Cpu,
  Server,
  Monitor,
  Bell,
  Radio,
  CheckCircle2,
  Mail,
  MessageSquare,
  TrendingUp,
  Layers,
  Users,
  ExternalLink,
} from "lucide-react";

interface RegionSummary {
  flow_meter_integrated?: number;
  rca_integrated?: number;
  pressure_transmitter_integrated?: number;
  total_villages_integrated?: number;
  total_esr_integrated?: number;
  total_schemes_integrated?: number;
  fully_completed_schemes?: number;
  fully_completed_villages?: number;
}

const carouselImages = [
  {
    url: "https://images.unsplash.com/photo-1504297050568-910d24c426d3?w=1200&h=400&fit=crop",
    title: "Smart Water Monitoring",
    subtitle: "IoT-enabled water supply management for Maharashtra",
  },
  {
    url: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1200&h=400&fit=crop",
    title: "Jal Jeevan Mission",
    subtitle: "Har Ghar Jal - Ensuring water for every household",
  },
  {
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=400&fit=crop",
    title: "Rural Infrastructure",
    subtitle: "Building sustainable water supply systems",
  },
  {
    url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=400&fit=crop",
    title: "Real-time Monitoring",
    subtitle: "24/7 surveillance of water quality and quantity",
  },
  {
    url: "https://images.unsplash.com/photo-1518173946687-a4c036bc0a7a?w=1200&h=400&fit=crop",
    title: "Clean Water Access",
    subtitle: "55 LPCD safe drinking water for all",
  },
];

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: regionSummary } = useQuery<RegionSummary>({
    queryKey: ["/api/regions/summary"],
  });

  const flowMeters = Number(regionSummary?.flow_meter_integrated) || 0;
  const chlorineAnalyzers = Number(regionSummary?.rca_integrated) || 0;
  const pressureTransmitters =
    Number(regionSummary?.pressure_transmitter_integrated) || 0;
  const totalSensors = flowMeters + chlorineAnalyzers + pressureTransmitters;
  const villages = regionSummary?.total_villages_integrated || 0;
  const esrs = regionSummary?.total_esr_integrated || 0;

  const totalSchemes = regionSummary?.total_schemes_integrated || 0;
  const fullyCompletedSchemes = regionSummary?.fully_completed_schemes || 0;
  const partialSchemes = totalSchemes - fullyCompletedSchemes;

  const totalVillages = regionSummary?.total_villages_integrated || 0;
  const fullyCompletedVillages = regionSummary?.fully_completed_villages || 0;
  const partialVillages = totalVillages - fullyCompletedVillages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length,
    );

  const stats = [
    {
      icon: Cpu,
      value: totalSensors.toLocaleString(),
      label: "IoT Sensors Deployed",
      gradient: "from-sky-400 to-blue-600",
    },
    {
      icon: Home,
      value: villages.toLocaleString(),
      label: "Villages Covered",
      gradient: "from-teal-400 to-emerald-600",
    },
    {
      icon: Building2,
      value: esrs.toLocaleString(),
      label: "ESRs Monitored",
      gradient: "from-indigo-400 to-purple-600",
    },
    {
      icon: Users,
      value: "27.9L+",
      label: "Households Served",
      gradient: "from-orange-400 to-rose-500",
    },
  ];

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Residual Chlorine Analysers", "Pressure Sensors"],
      description:
        "Sensor-enabled devices deployed across villages transmitting via MQTT protocol",
      gradient: "from-sky-500 to-blue-600",
      bgGradient: "from-sky-50 via-blue-50 to-indigo-50",
      iconBg: "bg-sky-100",
      iconColor: "text-sky-600",
    },
    {
      icon: Radio,
      title: "Communication Layer",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description:
        "Data routing through MQTT adapters with load balancing for all villages",
      gradient: "from-teal-500 to-cyan-600",
      bgGradient: "from-teal-50 via-cyan-50 to-emerald-50",
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization Tools"],
      description:
        "Integrated Command and Control Centre at State JJM Office, Belapur",
      gradient: "from-violet-500 to-purple-600",
      bgGradient: "from-violet-50 via-purple-50 to-fuchsia-50",
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
    },
  ];

  const deviceBreakdown = [
    {
      icon: Waves,
      name: "Flow Meters",
      count: flowMeters.toLocaleString(),
      description: "High-precision water flow measurement",
      gradient: "from-sky-500 to-blue-600",
      bgGradient: "from-sky-50 to-blue-100",
      ringColor: "ring-sky-200",
    },
    {
      icon: Droplets,
      name: "Residual Chlorine Analysers",
      count: chlorineAnalyzers.toLocaleString(),
      description: "Water quality monitoring (0.2-0.5 mg/L)",
      gradient: "from-teal-500 to-emerald-600",
      bgGradient: "from-teal-50 to-emerald-100",
      ringColor: "ring-teal-200",
    },
    {
      icon: Gauge,
      name: "Pressure Transmitters",
      count: pressureTransmitters.toLocaleString(),
      description: "Network pressure monitoring (0.2-0.7 Bar)",
      gradient: "from-violet-500 to-purple-600",
      bgGradient: "from-violet-50 to-purple-100",
      ringColor: "ring-violet-200",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Header with Login Buttons */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="/images/jal-jeevan-mission-logo.png"
                alt="Har Ghar Jal - Jal Jeevan Mission"
                className="h-12 md:h-14"
                data-testid="img-header-logo"
              />
              <div className="hidden md:block">
                <h1 className="text-lg font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Maharashtra Water Infrastructure
                </h1>
                <p className="text-xs text-slate-500">
                  Jal Jeevan Mission Initiative
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
                onClick={() => setLocation("/admin")}
                data-testid="button-admin-login"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Login
              </Button>
              <Button
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200"
                onClick={() => setLocation("/user-login")}
                data-testid="button-user-login"
              >
                <LogIn className="w-4 h-4 mr-2" />
                User Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Image Carousel */}
      <div className="relative w-full aspect-[16/6] max-h-[420px] overflow-hidden">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="max-w-7xl mx-auto">
                <h2
                  className="text-2xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg"
                  data-testid="text-carousel-title"
                >
                  {image.title}
                </h2>
                <p className="text-sm md:text-lg text-white/90 max-w-xl font-light">
                  {image.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 backdrop-blur-md p-3 rounded-full transition-all duration-300 border border-white/20 hover:scale-110"
          data-testid="button-carousel-prev"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 backdrop-blur-md p-3 rounded-full transition-all duration-300 border border-white/20 hover:scale-110"
          data-testid="button-carousel-next"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-500 ${index === currentSlide ? "bg-white w-8 shadow-lg" : "bg-white/40 w-2 hover:bg-white/60"}`}
              data-testid={`button-carousel-dot-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Banner */}
      <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 group"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div
                  className={`bg-gradient-to-br ${stat.gradient} p-3 rounded-xl shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                </div>
                {index < stats.length - 1 && (
                  <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-slate-600 to-transparent ml-6" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-blue-100">
              <Activity className="w-4 h-4" />
              About the Initiative
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight"
              data-testid="text-about-title"
            >
              Transforming Rural Water Supply with{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Smart Technology</span>
            </h2>
            <div className="text-slate-600 space-y-4 leading-relaxed text-lg">
              <p>
                Jal Jeevan Mission (JJM) is a flagship initiative by the
                Government of India, aimed at ensuring{" "}
                <strong className="text-slate-800 font-semibold">"Har Ghar Jal"</strong>{" "}
                through Functional Household Tap Connections (FHTCs). The
                mission envisions every rural household having access to{" "}
                <strong className="text-slate-800 font-semibold">
                  55 litres per capita per day (LPCD)
                </strong>{" "}
                of prescribed quality drinking water.
              </p>
              <p>
                In Maharashtra, the State Water and Sanitation Mission (SWSM)
                implements JJM with Maharashtra Jeevan Pradhikaran (MJP) and
                Zilla Parishad (ZP) as key implementation agencies.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5 mt-8">
              <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 rounded-2xl p-6 border border-blue-100/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">1,006</div>
                <div className="text-sm text-slate-600 mt-2 font-medium">
                  Multi Village Schemes
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 rounded-2xl p-6 border border-emerald-100/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">7,830</div>
                <div className="text-sm text-slate-600 mt-2 font-medium">
                  Villages Under MVS
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 border-0 shadow-2xl overflow-hidden rounded-3xl">
            <CardContent className="p-8 relative">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
              <h3 className="font-bold text-white text-xl mb-6 flex items-center gap-3 relative">
                <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-2.5 rounded-xl shadow-lg">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                Primary Goals
              </h3>
              <ul className="space-y-4 relative">
                {[
                  "Monitor water supply schemes effectively",
                  "Ensure adequate quantity and quality",
                  "Streamline operations across the state",
                  "Detect water shortages or contamination",
                  "Enhance efficiency and accountability",
                ].map((goal, index) => (
                  <li key={index} className="flex items-start gap-4 group">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white shadow-lg group-hover:scale-110 transition-transform">
                      {index + 1}
                    </div>
                    <span className="text-slate-300 text-sm pt-1">{goal}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
                <div className="bg-white/5 rounded-2xl p-5 backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="text-xs text-slate-400 mb-2 font-medium">
                    MJP Coverage
                  </div>
                  <div className="text-2xl font-bold text-white">389 MVS</div>
                  <div className="text-xs text-emerald-400 mt-1 font-medium">
                    6,094 villages
                  </div>
                </div>
                <div className="bg-white/5 rounded-2xl p-5 backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="text-xs text-slate-400 mb-2 font-medium">ZP Coverage</div>
                  <div className="text-2xl font-bold text-white">617 MVS</div>
                  <div className="text-xs text-emerald-400 mt-1 font-medium">
                    1,736 villages
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Architecture Section */}
      <div className="bg-gradient-to-b from-white via-slate-50/50 to-white py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-50 to-purple-50 text-violet-600 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-violet-100">
              <Layers className="w-4 h-4" />
              System Architecture
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
              data-testid="text-architecture-title"
            >
              IoT System Architecture
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              SWSM's comprehensive three-layer architecture ensures reliable
              data collection, transmission, and analysis across the entire
              water distribution network.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {architectureLayers.map((layer, index) => (
              <Card
                key={index}
                className={`overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl`}
              >
                <div className={`bg-gradient-to-r ${layer.gradient} p-5`}>
                  <div className="flex items-center justify-between">
                    <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm">
                      <layer.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs bg-white/20 px-4 py-1.5 rounded-full text-white font-semibold backdrop-blur-sm">
                      Layer {index + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-xl mt-4">
                    {layer.title}
                  </h3>
                </div>
                <CardContent className={`p-5 bg-gradient-to-br ${layer.bgGradient}`}>
                  <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                    {layer.description}
                  </p>
                  <div className="space-y-2.5">
                    {layer.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-3 shadow-sm border border-white"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm text-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ICCC Highlight */}
          <div className="relative bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 items-center relative">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-3.5 rounded-2xl shadow-lg">
                    <Monitor className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    ICCC - Belapur
                  </h3>
                </div>
                <p className="text-slate-300 mb-5 leading-relaxed text-lg">
                  The Integrated Command and Control Centre (ICCC) at the State
                  JJM Office serves as the nerve center for centralized
                  monitoring, equipped with advanced hardware and AVEVA PI
                  visualization software.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    "State-wide View",
                    "Real-time Analytics",
                    "24/7 Monitoring",
                  ].map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gradient-to-r from-white/10 to-white/5 px-4 py-2 rounded-full text-sm text-white font-medium border border-white/10 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ICCC Statistics */}
                <div className="bg-white/5 rounded-2xl p-5 border border-white/10 backdrop-blur-sm">
                  <div className="grid grid-cols-2 gap-5 text-sm">
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                      <span className="text-slate-400">
                        Fully Completed Schemes
                      </span>
                      <span className="text-emerald-400 font-bold text-lg">
                        {fullyCompletedSchemes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                      <span className="text-slate-400">Partial Schemes</span>
                      <span className="text-amber-400 font-bold text-lg">
                        {partialSchemes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                      <span className="text-slate-400">
                        Fully Completed Villages
                      </span>
                      <span className="text-blue-400 font-bold text-lg">
                        {fullyCompletedVillages.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                      <span className="text-slate-400">Partial Villages</span>
                      <span className="text-violet-400 font-bold text-lg">
                        {partialVillages.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Mail, label: "Email Alerts", gradient: "from-rose-400 to-pink-500" },
                  { icon: MessageSquare, label: "SMS Notifications", gradient: "from-violet-400 to-purple-500" },
                  { icon: Bell, label: "In-App Alerts", gradient: "from-amber-400 to-orange-500" },
                  { icon: TrendingUp, label: "Escalation Matrix", gradient: "from-emerald-400 to-teal-500" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white/5 rounded-2xl p-5 text-center border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm group"
                  >
                    <div className={`bg-gradient-to-br ${item.gradient} p-3 rounded-xl inline-block mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm font-medium text-white">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Devices Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-600 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-emerald-100">
              <Cpu className="w-4 h-4" />
              IoT Devices
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
              data-testid="text-devices-title"
            >
              Smart Monitoring Devices
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Our IoT device network enables comprehensive, real-time monitoring
              of water supply quality and quantity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {deviceBreakdown.map((device, index) => (
              <Card
                key={index}
                className={`bg-gradient-to-br ${device.bgGradient} border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl ring-1 ${device.ringColor}`}
              >
                <CardContent className="p-7">
                  <div className="flex items-start gap-5">
                    <div
                      className={`bg-gradient-to-br ${device.gradient} p-4 rounded-2xl shadow-lg`}
                    >
                      <device.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 text-lg leading-tight">
                        {device.name}
                      </h4>
                      <div
                        className={`text-4xl font-bold bg-gradient-to-r ${device.gradient} bg-clip-text text-transparent my-3`}
                      >
                        {device.count}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {device.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Important Links */}
      <div className="bg-gradient-to-r from-slate-50 via-slate-100 to-slate-50 py-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-bold text-slate-800 mb-5 text-lg">Important Links</h3>
          <div className="flex flex-wrap gap-4">
            {[
              { href: "https://jaljeevanmission.gov.in/", label: "JJM Portal" },
              { href: "https://ejalshakti.gov.in/", label: "eJalShakti" },
              {
                href: "https://swsm.maharashtra.gov.in/",
                label: "SWSM Maharashtra",
              },
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-700 hover:text-blue-600 bg-white px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200 hover:border-blue-200 font-medium group"
              >
                <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" /> {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <div className="font-semibold text-xl mb-1">
                State Water and Sanitation Mission
              </div>
              <div className="text-sm text-slate-400">
                Water Supply & Sanitation Department, Govt. of Maharashtra
              </div>
            </div>
            <div className="text-sm text-slate-400">
              Content owned by SWSM, Maharashtra
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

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
  ArrowRight,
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
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      icon: Home,
      value: villages.toLocaleString(),
      label: "Villages Covered",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
    },
    {
      icon: Building2,
      value: esrs.toLocaleString(),
      label: "ESRs Monitored",
      color: "from-violet-500 to-violet-600",
      bgColor: "bg-violet-50",
      textColor: "text-violet-600",
    },
    {
      icon: Users,
      value: "27.9L+",
      label: "Households Served",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
    },
  ];

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Residual Chlorine Analysers", "Pressure Sensors"],
      description:
        "Sensor-enabled devices deployed across villages transmitting via MQTT protocol",
      color: "from-blue-500 to-blue-600",
      lightColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Radio,
      title: "Communication Layer",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description:
        "Data routing through MQTT adapters with load balancing for all villages",
      color: "from-teal-500 to-teal-600",
      lightColor: "bg-teal-50",
      borderColor: "border-teal-200",
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization Tools"],
      description:
        "Integrated Command and Control Centre at State JJM Office, Belapur",
      color: "from-violet-500 to-violet-600",
      lightColor: "bg-violet-50",
      borderColor: "border-violet-200",
    },
  ];

  const deviceBreakdown = [
    {
      icon: Waves,
      name: "Flow Meters",
      count: flowMeters.toLocaleString(),
      description: "High-precision water flow measurement",
      color: "from-blue-500 to-cyan-500",
      lightBg: "bg-gradient-to-br from-blue-50 to-cyan-50",
    },
    {
      icon: Droplets,
      name: "Residual Chlorine Analysers",
      count: chlorineAnalyzers.toLocaleString(),
      description: "Water quality monitoring (0.2-0.5 mg/L)",
      color: "from-emerald-500 to-green-500",
      lightBg: "bg-gradient-to-br from-emerald-50 to-green-50",
    },
    {
      icon: Gauge,
      name: "Pressure Transmitters",
      count: pressureTransmitters.toLocaleString(),
      description: "Network pressure monitoring (0.2-0.7 Bar)",
      color: "from-violet-500 to-purple-500",
      lightBg: "bg-gradient-to-br from-violet-50 to-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header with Login Buttons */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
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
                <h1 className="text-lg font-bold text-slate-800">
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
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
                onClick={() => setLocation("/admin")}
                data-testid="button-admin-login"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Login
              </Button>
              <Button
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white"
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
      <div className="relative w-full aspect-[16/6] max-h-[400px] overflow-hidden">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ${index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="max-w-7xl mx-auto">
                <h2
                  className="text-2xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg"
                  data-testid="text-carousel-title"
                >
                  {image.title}
                </h2>
                <p className="text-sm md:text-lg text-white/90 max-w-xl">
                  {image.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-200 border border-white/30"
          data-testid="button-carousel-prev"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-200 border border-white/30"
          data-testid="button-carousel-next"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "bg-white w-8" : "bg-white/50 w-2 hover:bg-white/70"}`}
              data-testid={`button-carousel-dot-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-3 group"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div
                  className={`bg-gradient-to-br ${stat.color} p-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <stat.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </div>
                {index < stats.length - 1 && (
                  <div className="hidden md:block w-px h-10 bg-slate-700 ml-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-sm font-medium px-3 py-1.5 rounded-full mb-4">
              <Activity className="w-4 h-4" />
              About the Initiative
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 leading-tight"
              data-testid="text-about-title"
            >
              Transforming Rural Water Supply with{" "}
              <span className="text-blue-600">Smart Technology</span>
            </h2>
            <div className="text-slate-600 space-y-3 leading-relaxed">
              <p>
                Jal Jeevan Mission (JJM) is a flagship initiative by the
                Government of India, aimed at ensuring{" "}
                <strong className="text-slate-800">"Har Ghar Jal"</strong>{" "}
                through Functional Household Tap Connections (FHTCs). The
                mission envisions every rural household having access to{" "}
                <strong className="text-slate-800">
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
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
                <div className="text-3xl font-bold text-blue-600">1,006</div>
                <div className="text-sm text-slate-600 mt-1">
                  Multi Village Schemes
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-5 border border-emerald-100">
                <div className="text-3xl font-bold text-emerald-600">7,830</div>
                <div className="text-sm text-slate-600 mt-1">
                  Villages Under MVS
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-6 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
              <h3 className="font-bold text-white text-lg mb-4 flex items-center gap-2 relative">
                <div className="bg-emerald-500/20 p-2 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                Primary Goals
              </h3>
              <ul className="space-y-3 relative">
                {[
                  "Monitor water supply schemes effectively",
                  "Ensure adequate quantity and quality",
                  "Streamline operations across the state",
                  "Detect water shortages or contamination",
                  "Enhance efficiency and accountability",
                ].map((goal, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white shadow-lg">
                      {index + 1}
                    </div>
                    <span className="text-slate-300 text-sm">{goal}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-4 mt-28 pt-4 border-t border-white/10">
                <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-xs text-slate-400 mb-1">
                    MJP Coverage
                  </div>
                  <div className="text-xl font-bold text-white">389 MVS</div>
                  <div className="text-xs text-emerald-400 mt-1">
                    6,094 villages
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-xs text-slate-400 mb-1">ZP Coverage</div>
                  <div className="text-xl font-bold text-white">617 MVS</div>
                  <div className="text-xs text-emerald-400 mt-1">
                    1,736 villages
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Architecture Section */}
      <div className="bg-white py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-600 text-sm font-medium px-3 py-1.5 rounded-full mb-4">
              <Layers className="w-4 h-4" />
              System Architecture
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold text-slate-800 mb-3"
              data-testid="text-architecture-title"
            >
              IoT System Architecture
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              SWSM's comprehensive three-layer architecture ensures reliable
              data collection, transmission, and analysis across the entire
              water distribution network.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {architectureLayers.map((layer, index) => (
              <Card
                key={index}
                className={`overflow-hidden border-2 ${layer.borderColor} shadow-lg hover:shadow-xl transition-shadow`}
              >
                <div className={`bg-gradient-to-r ${layer.color} p-4`}>
                  <div className="flex items-center justify-between">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                      <layer.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs bg-white/20 px-3 py-1 rounded-full text-white font-medium backdrop-blur-sm">
                      Layer {index + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg mt-3">
                    {layer.title}
                  </h3>
                </div>
                <CardContent className={`p-4 ${layer.lightColor}`}>
                  <p className="text-sm text-slate-600 mb-4">
                    {layer.description}
                  </p>
                  <div className="space-y-2">
                    {layer.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm"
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
          <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-cyan-500/20 p-3 rounded-xl">
                    <Monitor className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    ICCC - Belapur
                  </h3>
                </div>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  The Integrated Command and Control Centre (ICCC) at the State
                  JJM Office serves as the nerve center for centralized
                  monitoring, equipped with advanced hardware and AVEVA PI
                  visualization software.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "State-wide View",
                    "Real-time Analytics",
                    "24/7 Monitoring",
                  ].map((tag, i) => (
                    <span
                      key={i}
                      className="bg-white/10 px-3 py-1.5 rounded-full text-xs text-white font-medium border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ICCC Statistics - Simple inline display */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">
                        Fully Completed Schemes
                      </span>
                      <span className="text-emerald-400 font-bold">
                        {fullyCompletedSchemes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Partial Schemes</span>
                      <span className="text-amber-400 font-bold">
                        {partialSchemes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">
                        Fully Completed Villages
                      </span>
                      <span className="text-blue-400 font-bold">
                        {fullyCompletedVillages.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Partial Villages</span>
                      <span className="text-violet-400 font-bold">
                        {partialVillages.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Mail, label: "Email Alerts" },
                  { icon: MessageSquare, label: "SMS Notifications" },
                  { icon: Bell, label: "In-App Alerts" },
                  { icon: TrendingUp, label: "Escalation Matrix" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white/5 rounded-xl p-4 text-center border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="bg-cyan-500/20 p-2 rounded-lg inline-block mb-2">
                      <item.icon className="w-5 h-5 text-cyan-400" />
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
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 text-sm font-medium px-3 py-1.5 rounded-full mb-4">
              <Cpu className="w-4 h-4" />
              IoT Devices
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold text-slate-800 mb-3"
              data-testid="text-devices-title"
            >
              Smart Monitoring Devices
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our IoT device network enables comprehensive, real-time monitoring
              of water supply quality and quantity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {deviceBreakdown.map((device, index) => (
              <Card
                key={index}
                className={`${device.lightBg} border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`bg-gradient-to-br ${device.color} p-3 rounded-xl shadow-lg`}
                    >
                      <device.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 text-lg">
                        {device.name}
                      </h4>
                      <div
                        className={`text-3xl font-bold bg-gradient-to-r ${device.color} bg-clip-text text-transparent my-2`}
                      >
                        {device.count}
                      </div>
                      <p className="text-sm text-slate-500">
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
      <div className="bg-slate-100 py-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-bold text-slate-800 mb-4">Important Links</h3>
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
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all border border-slate-200"
              >
                <ExternalLink className="w-4 h-4" /> {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <div className="font-semibold text-lg">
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

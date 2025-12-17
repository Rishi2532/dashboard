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
      bgColor: "bg-orange-500",
    },
    {
      icon: Home,
      value: villages.toLocaleString(),
      label: "Villages Covered",
      bgColor: "bg-green-600",
    },
    {
      icon: Building2,
      value: esrs.toLocaleString(),
      label: "ESRs Monitored",
      bgColor: "bg-blue-700",
    },
    {
      icon: Users,
      value: "27.9L+",
      label: "Households Served",
      bgColor: "bg-orange-600",
    },
  ];

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Residual Chlorine Analysers", "Pressure Sensors"],
      description:
        "Sensor-enabled devices deployed across villages transmitting via MQTT protocol",
      headerBg: "bg-blue-700",
      bodyBg: "bg-blue-50",
    },
    {
      icon: Radio,
      title: "Communication Layer",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description:
        "Data routing through MQTT adapters with load balancing for all villages",
      headerBg: "bg-green-700",
      bodyBg: "bg-green-50",
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization Tools"],
      description:
        "Integrated Command and Control Centre at State JJM Office, Belapur",
      headerBg: "bg-orange-600",
      bodyBg: "bg-orange-50",
    },
  ];

  const deviceBreakdown = [
    {
      icon: Waves,
      name: "Flow Meters",
      count: flowMeters.toLocaleString(),
      description: "High-precision water flow measurement",
      iconBg: "bg-blue-600",
      cardBg: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Droplets,
      name: "Residual Chlorine Analysers",
      count: chlorineAnalyzers.toLocaleString(),
      description: "Water quality monitoring (0.2-0.5 mg/L)",
      iconBg: "bg-green-600",
      cardBg: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      icon: Gauge,
      name: "Pressure Transmitters",
      count: pressureTransmitters.toLocaleString(),
      description: "Network pressure monitoring (0.2-0.7 Bar)",
      iconBg: "bg-orange-500",
      cardBg: "bg-orange-50",
      borderColor: "border-orange-200",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Login Buttons - Government Style */}
      <header className="bg-white shadow-sm border-b-4 border-orange-500 sticky top-0 z-50">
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
                <h1 className="text-lg font-bold text-blue-800">
                  Maharashtra Water Infrastructure
                </h1>
                <p className="text-xs text-gray-600">
                  Jal Jeevan Mission Initiative
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="border-blue-700 text-blue-700 hover:bg-blue-50"
                onClick={() => setLocation("/admin")}
                data-testid="button-admin-login"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Login
              </Button>
              <Button
                className="bg-orange-500 hover:bg-orange-600 text-white"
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
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/30 to-transparent" />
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
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-300 border border-white/30"
          data-testid="button-carousel-prev"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-300 border border-white/30"
          data-testid="button-carousel-next"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-500 ${index === currentSlide ? "bg-orange-500 w-8" : "bg-white/50 w-2 hover:bg-white/70"}`}
              data-testid={`button-carousel-dot-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Banner - Government Colors */}
      <div className="bg-blue-800 py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 group"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div
                  className={`${stat.bgColor} p-3 rounded-lg shadow-md`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-blue-200">{stat.label}</div>
                </div>
                {index < stats.length - 1 && (
                  <div className="hidden md:block w-px h-12 bg-blue-600 ml-6" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-orange-200">
              <Activity className="w-4 h-4" />
              About the Initiative
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-blue-800 mb-6 leading-tight"
              data-testid="text-about-title"
            >
              Transforming Rural Water Supply with{" "}
              <span className="text-orange-600">Smart Technology</span>
            </h2>
            <div className="text-gray-700 space-y-4 leading-relaxed text-lg">
              <p>
                Jal Jeevan Mission (JJM) is a flagship initiative by the
                Government of India, aimed at ensuring{" "}
                <strong className="text-blue-800">"Har Ghar Jal"</strong>{" "}
                through Functional Household Tap Connections (FHTCs). The
                mission envisions every rural household having access to{" "}
                <strong className="text-blue-800">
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
              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="text-4xl font-bold text-blue-700">1,006</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  Multi Village Schemes
                </div>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                <div className="text-4xl font-bold text-green-700">7,830</div>
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  Villages Under MVS
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-blue-800 border-0 shadow-xl overflow-hidden rounded-xl">
            <CardContent className="p-8">
              <h3 className="font-bold text-white text-xl mb-6 flex items-center gap-3">
                <div className="bg-green-500 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                Primary Goals
              </h3>
              <ul className="space-y-4">
                {[
                  "Monitor water supply schemes effectively",
                  "Ensure adequate quantity and quality",
                  "Streamline operations across the state",
                  "Detect water shortages or contamination",
                  "Enhance efficiency and accountability",
                ].map((goal, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white">
                      {index + 1}
                    </div>
                    <span className="text-blue-100 text-sm pt-1">{goal}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-blue-700">
                <div className="bg-blue-700 rounded-xl p-5">
                  <div className="text-xs text-blue-300 mb-2 font-medium">
                    MJP Coverage
                  </div>
                  <div className="text-2xl font-bold text-white">389 MVS</div>
                  <div className="text-xs text-green-400 mt-1 font-medium">
                    6,094 villages
                  </div>
                </div>
                <div className="bg-blue-700 rounded-xl p-5">
                  <div className="text-xs text-blue-300 mb-2 font-medium">ZP Coverage</div>
                  <div className="text-2xl font-bold text-white">617 MVS</div>
                  <div className="text-xs text-green-400 mt-1 font-medium">
                    1,736 villages
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Architecture Section */}
      <div className="bg-white py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-blue-200">
              <Layers className="w-4 h-4" />
              System Architecture
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-blue-800 mb-4"
              data-testid="text-architecture-title"
            >
              IoT System Architecture
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              SWSM's comprehensive three-layer architecture ensures reliable
              data collection, transmission, and analysis across the entire
              water distribution network.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {architectureLayers.map((layer, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 border-gray-200 shadow-md hover:shadow-lg transition-all duration-300 rounded-xl"
              >
                <div className={`${layer.headerBg} p-5`}>
                  <div className="flex items-center justify-between">
                    <div className="bg-white/20 p-2.5 rounded-lg">
                      <layer.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs bg-white/20 px-4 py-1.5 rounded-full text-white font-semibold">
                      Layer {index + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-xl mt-4">
                    {layer.title}
                  </h3>
                </div>
                <CardContent className={`p-5 ${layer.bodyBg}`}>
                  <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                    {layer.description}
                  </p>
                  <div className="space-y-2.5">
                    {layer.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-gray-700 font-medium">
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
          <div className="bg-blue-800 rounded-xl p-8 md:p-10 shadow-xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-orange-500 p-3.5 rounded-xl shadow-lg">
                    <Monitor className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    ICCC - Belapur
                  </h3>
                </div>
                <p className="text-blue-100 mb-5 leading-relaxed text-lg">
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
                      className="bg-blue-700 px-4 py-2 rounded-full text-sm text-white font-medium border border-blue-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ICCC Statistics */}
                <div className="bg-blue-700 rounded-xl p-5">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center justify-between p-3 bg-blue-600 rounded-lg">
                      <span className="text-blue-200">
                        Fully Completed Schemes
                      </span>
                      <span className="text-green-400 font-bold text-lg">
                        {fullyCompletedSchemes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-600 rounded-lg">
                      <span className="text-blue-200">Partial Schemes</span>
                      <span className="text-orange-400 font-bold text-lg">
                        {partialSchemes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-600 rounded-lg">
                      <span className="text-blue-200">
                        Fully Completed Villages
                      </span>
                      <span className="text-green-400 font-bold text-lg">
                        {fullyCompletedVillages.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-600 rounded-lg">
                      <span className="text-blue-200">Partial Villages</span>
                      <span className="text-orange-400 font-bold text-lg">
                        {partialVillages.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Mail, label: "Email Alerts", bgColor: "bg-orange-500" },
                  { icon: MessageSquare, label: "SMS Notifications", bgColor: "bg-green-600" },
                  { icon: Bell, label: "In-App Alerts", bgColor: "bg-blue-600" },
                  { icon: TrendingUp, label: "Escalation Matrix", bgColor: "bg-orange-600" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-blue-700 rounded-xl p-5 text-center border border-blue-600 hover:bg-blue-600 transition-all duration-300"
                  >
                    <div className={`${item.bgColor} p-3 rounded-lg inline-block mb-3 shadow-md`}>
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
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-green-200">
              <Cpu className="w-4 h-4" />
              IoT Devices
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-blue-800 mb-4"
              data-testid="text-devices-title"
            >
              Smart Monitoring Devices
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our IoT device network enables comprehensive, real-time monitoring
              of water supply quality and quantity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {deviceBreakdown.map((device, index) => (
              <Card
                key={index}
                className={`${device.cardBg} border-2 ${device.borderColor} shadow-md hover:shadow-lg transition-all duration-300 rounded-xl`}
              >
                <CardContent className="p-7">
                  <div className="flex items-start gap-5">
                    <div
                      className={`${device.iconBg} p-4 rounded-xl shadow-md`}
                    >
                      <device.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-lg leading-tight">
                        {device.name}
                      </h4>
                      <div className="text-4xl font-bold text-blue-800 my-3">
                        {device.count}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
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
      <div className="bg-orange-50 py-8 border-t-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-bold text-blue-800 mb-5 text-lg">Important Links</h3>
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
                className="flex items-center gap-2 text-sm text-blue-700 hover:text-blue-900 bg-white px-5 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-orange-200 font-medium"
              >
                <ExternalLink className="w-4 h-4" /> {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer - Government Style */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <div className="font-semibold text-xl mb-1">
                State Water and Sanitation Mission
              </div>
              <div className="text-sm text-blue-300">
                Water Supply & Sanitation Department, Govt. of Maharashtra
              </div>
            </div>
            <div className="text-sm text-blue-300">
              Content owned by SWSM, Maharashtra
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

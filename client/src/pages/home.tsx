import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/dashboard/header";
import { useQuery } from "@tanstack/react-query";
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
      color: "bg-blue-600",
    },
    {
      icon: Home,
      value: villages.toLocaleString(),
      label: "Villages Covered",
      color: "bg-green-600",
    },
    {
      icon: Building2,
      value: esrs.toLocaleString(),
      label: "ESRs Monitored",
      color: "bg-purple-600",
    },
    {
      icon: Users,
      value: "27.9L+",
      label: "Households Served",
      color: "bg-orange-600",
    },
  ];

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Residual Chlorine Analysers", "Pressure Sensors"],
      description:
        "Sensor-enabled devices deployed across villages transmitting via MQTT protocol",
      color: "bg-blue-600",
    },
    {
      icon: Radio,
      title: "Communication Layer",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description:
        "Data routing through MQTT adapters with load balancing for all villages",
      color: "bg-teal-600",
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization Tools"],
      description:
        "Integrated Command and Control Centre at State JJM Office, Belapur",
      color: "bg-purple-600",
    },
  ];

  const deviceBreakdown = [
    {
      icon: Waves,
      name: "Flow Meters",
      count: flowMeters.toLocaleString(),
      description: "High-precision water flow measurement",
      color: "bg-blue-500",
    },
    {
      icon: Droplets,
      name: "Residual Chlorine Analysers",
      count: chlorineAnalyzers.toLocaleString(),
      description: "Water quality monitoring (0.2-0.5 mg/L)",
      color: "bg-green-500",
    },
    {
      icon: Gauge,
      name: "Pressure Transmitters",
      count: pressureTransmitters.toLocaleString(),
      description: "Network pressure monitoring (0.2-0.7 Bar)",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Image Carousel */}
      <div className="relative w-full aspect-[16/7] max-h-[350px] overflow-hidden bg-gradient-to-b from-blue-900 to-blue-800">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-0 right-0 text-center text-white px-4">
              <h2
                className="text-lg md:text-2xl font-bold mb-1"
                data-testid="text-carousel-title"
              >
                {image.title}
              </h2>
              <p className="text-xs md:text-sm text-white/90">
                {image.subtitle}
              </p>
            </div>
          </div>
        ))}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full"
          data-testid="button-carousel-prev"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full"
          data-testid="button-carousel-next"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
              data-testid={`button-carousel-dot-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-white"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className={`${stat.color} p-2 rounded-lg`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold">
                    {stat.value}
                  </div>
                  <div className="text-xs text-blue-100">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-600 text-sm font-medium mb-2">
              <Activity className="w-4 h-4" />
              About the Initiative
            </div>
            <h2
              className="text-xl md:text-2xl font-bold text-gray-900 mb-3"
              data-testid="text-about-title"
            >
              Transforming Rural Water Supply with{" "}
              <span className="text-blue-600">Smart Technology</span>
            </h2>
            <div className="text-sm text-gray-600 space-y-2">
              <p>
                Jal Jeevan Mission (JJM) is a flagship initiative by the
                Government of India, aimed at ensuring{" "}
                <strong>"Har Ghar Jal"</strong> through Functional Household Tap
                Connections (FHTCs). The mission envisions every rural household
                having access to{" "}
                <strong>55 litres per capita per day (LPCD)</strong> of
                prescribed quality drinking water.
              </p>
              <p>
                In Maharashtra, the State Water and Sanitation Mission (SWSM)
                implements JJM with Maharashtra Jeevan Pradhikaran (MJP) and
                Zilla Parishad (ZP) as key implementation agencies.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-xl font-bold text-blue-700">1,006</div>
                <div className="text-xs text-gray-600">
                  Multi Village Schemes
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-xl font-bold text-green-700">7,830</div>
                <div className="text-xs text-gray-600">Villages Under MVS</div>
              </div>
            </div>
          </div>

          <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
            <CardContent className="p-4">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300" />
                Primary Goals
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  "Monitor water supply schemes effectively",
                  "Ensure adequate quantity and quality",
                  "Streamline operations across the state",
                  "Detect water shortages or contamination",
                  "Enhance efficiency and accountability",
                ].map((goal, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-xs">
                      {index + 1}
                    </div>
                    <span className="text-white/90">{goal}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/20">
                <div>
                  <div className="text-xs text-white/60">MJP Coverage</div>
                  <div className="text-lg font-bold">389 MVS</div>
                  <div className="text-xs text-cyan-300">6,094 villages</div>
                </div>
                <div>
                  <div className="text-xs text-white/60">ZP Coverage</div>
                  <div className="text-lg font-bold">617 MVS</div>
                  <div className="text-xs text-cyan-300">1,736 villages</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Architecture Section */}
      <div className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-purple-600 text-sm font-medium mb-2">
            <Layers className="w-4 h-4" />
            System Architecture
          </div>
          <h2
            className="text-xl md:text-2xl font-bold text-gray-900 mb-4"
            data-testid="text-architecture-title"
          >
            IoT System Architecture
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            SWSM's comprehensive three-layer architecture ensures reliable data
            collection, transmission, and analysis across the entire water
            distribution network.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {architectureLayers.map((layer, index) => (
              <Card key={index} className="overflow-hidden">
                <div className={`${layer.color} p-3 text-white`}>
                  <div className="flex items-center gap-2">
                    <layer.icon className="w-4 h-4" />
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                      Layer {index + 1}
                    </span>
                  </div>
                  <h3 className="font-bold mt-1">{layer.title}</h3>
                </div>
                <CardContent className="p-3">
                  <p className="text-xs text-gray-600 mb-2">
                    {layer.description}
                  </p>
                  <div className="space-y-1">
                    {layer.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ICCC Highlight */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-xl p-4 text-white">
            <div className="grid md:grid-cols-2 gap-4 items-center">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Monitor className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold">ICCC - Belapur</h3>
                </div>
                <p className="text-sm text-white/80 mb-3">
                  The Integrated Command and Control Centre (ICCC) at the State
                  JJM Office serves as the nerve center for centralized
                  monitoring, equipped with advanced hardware and AVEVA PI
                  visualization software.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/10 px-2 py-1 rounded-full text-xs">
                    State-wide View
                  </span>
                  <span className="bg-white/10 px-2 py-1 rounded-full text-xs">
                    Real-time Analytics
                  </span>
                  <span className="bg-white/10 px-2 py-1 rounded-full text-xs">
                    24/7 Monitoring
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <Mail className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                  <div className="text-xs font-medium">Email Alerts</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <MessageSquare className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                  <div className="text-xs font-medium">SMS Notifications</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <Bell className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                  <div className="text-xs font-medium">In-App Alerts</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <TrendingUp className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                  <div className="text-xs font-medium">Escalation Matrix</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Devices Section */}
      <div className="bg-gradient-to-b from-green-50 to-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-2">
            <Cpu className="w-4 h-4" />
            IoT Devices
          </div>
          <h2
            className="text-xl md:text-2xl font-bold text-gray-900 mb-4"
            data-testid="text-devices-title"
          >
            Smart Monitoring Devices
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Our network of IoT devices provides comprehensive monitoring of
            water supply quality and quantity.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {deviceBreakdown.map((device, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`${device.color} p-2 rounded-lg text-white`}
                    >
                      <device.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{device.name}</h4>
                      <div className="text-2xl font-bold text-gray-900 my-1">
                        {device.count}
                      </div>
                      <p className="text-xs text-gray-500">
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

      {/* CTA Section */}
      {/* <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Explore the Dashboard</h3>
          <p className="text-sm text-white/80 mb-4">Access real-time monitoring data and analytics</p>
          <Button onClick={() => setLocation("/dashboard")} className="bg-white text-blue-600 hover:bg-gray-100" data-testid="button-goto-dashboard">
            Go to Dashboard <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div> */}

      {/* Important Links */}
      <div className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-bold text-gray-800 mb-2">Important Links</h3>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://jaljeevanmission.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              <ExternalLink className="w-3 h-3" /> JJM Portal
            </a>
            <a
              href="https://ejalshakti.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              <ExternalLink className="w-3 h-3" /> eJalShakti
            </a>
            <a
              href="https://swsm.maharashtra.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              <ExternalLink className="w-3 h-3" /> SWSM Maharashtra
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <div>
              <div className="font-semibold">
                State Water and Sanitation Mission
              </div>
              <div className="text-xs text-gray-400">
                Water Supply & Sanitation Department, Govt. of Maharashtra
              </div>
            </div>
            <div className="text-xs text-gray-400">
              Content owned by SWSM, Maharashtra
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

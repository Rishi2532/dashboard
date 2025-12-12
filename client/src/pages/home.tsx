import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/header";
import { useQuery } from "@tanstack/react-query";
import {
  Droplets,
  Activity,
  MapPin,
  Gauge,
  Waves,
  Server,
  Monitor,
  Bell,
  ChevronDown,
  ArrowRight,
  Building2,
  Home,
  Cpu,
  Radio,
  BarChart3,
  Globe,
  CheckCircle2,
  Zap,
  Cloud,
  Database,
  Eye,
  AlertTriangle,
  Mail,
  MessageSquare,
  TrendingUp,
  Layers,
  Users,
  FileText,
  Flame,
  Wifi,
  PieChart,
  GitBranchPlus,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

interface RegionSummary {
  flow_meter_integrated?: number;
  rca_integrated?: number;
  pressure_transmitter_integrated?: number;
  total_villages_integrated?: number;
  total_esr_integrated?: number;
}

export default function HomePage() {
  const [, setLocation] = useLocation();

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

  const stats = [
    {
      icon: Cpu,
      value: totalSensors.toLocaleString(),
      label: "IoT Sensors Deployed",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Home,
      value: villages.toLocaleString(),
      label: "Villages Covered",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Building2,
      value: esrs.toLocaleString(),
      label: "ESRs Monitored",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Users,
      value: "27.9L+",
      label: "Households Served",
      color: "from-orange-500 to-amber-500",
    },
  ];

  const navigationCards = [
    {
      icon: BarChart3,
      title: "Dashboard",
      description: "Overview of water supply metrics",
      path: "/dashboard",
      color: "from-blue-600 to-blue-800",
    },
    {
      icon: GitBranchPlus,
      title: "Schemes",
      description: "View all water supply schemes",
      path: "/schemes",
      color: "from-teal-600 to-teal-800",
    },
    {
      icon: MapPin,
      title: "Regions",
      description: "Region-wise monitoring",
      path: "/regions",
      color: "from-green-600 to-green-800",
    },
    {
      icon: FileText,
      title: "Reports",
      description: "Generate and view reports",
      path: "/reports",
      color: "from-purple-600 to-purple-800",
    },
    {
      icon: PieChart,
      title: "Heatmap",
      description: "Hierarchical data visualization",
      path: "/hierarchy",
      color: "from-orange-600 to-orange-800",
    },
    {
      icon: Droplets,
      title: "Village LPCD",
      description: "Liters per capita per day",
      path: "/lpcd",
      color: "from-cyan-600 to-cyan-800",
    },
    {
      icon: GitBranchPlus,
      title: "Scheme LPCD",
      description: "Scheme-wise LPCD analysis",
      path: "/scheme-lpcd",
      color: "from-indigo-600 to-indigo-800",
    },
    {
      icon: Flame,
      title: "Chlorine",
      description: "Residual chlorine monitoring",
      path: "/chlorine",
      color: "from-red-600 to-red-800",
    },
    {
      icon: Gauge,
      title: "Pressure",
      description: "Network pressure analysis",
      path: "/pressure",
      color: "from-pink-600 to-pink-800",
    },
    {
      icon: Waves,
      title: "Water Consumption",
      description: "Daily consumption tracking",
      path: "/water-consumption",
      color: "from-blue-500 to-indigo-700",
    },
    {
      icon: Wifi,
      title: "Communication",
      description: "Device connectivity status",
      path: "/communication-status",
      color: "from-emerald-600 to-emerald-800",
    },
    {
      icon: Globe,
      title: "Maharashtra Map",
      description: "Interactive state map",
      path: "/maharashtra-map",
      color: "from-violet-600 to-violet-800",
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

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Residual Chlorine Analysers", "Pressure Sensors"],
      description:
        "Sensor-enabled devices deployed across villages transmitting via MQTT protocol",
      color: "from-blue-600 to-blue-800",
    },
    {
      icon: Radio,
      title: "Communication Layer",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description:
        "Data routing through MQTT adapters with load balancing for all villages",
      color: "from-teal-600 to-teal-800",
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization Tools"],
      description:
        "Integrated Command and Control Centre at State JJM Office, Belapur",
      color: "from-purple-600 to-purple-800",
    },
  ];

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        {/* Background - Light gradient with subtle pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50">
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%230369a1%22%20fill-opacity%3D%220.06%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 rounded-full shadow-lg">
              <Droplets className="w-5 h-5 text-white" />
              <span className="text-white font-medium">
                Jal Jeevan Mission - Har Ghar Jal
              </span>
            </div>

            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
              data-testid="text-hero-title"
            >
              Smart Water Monitoring
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                for Maharashtra
              </span>
            </h1>

            <p
              className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
              data-testid="text-hero-subtitle"
            >
              State Water and Sanitation Mission's IoT-powered platform ensuring
              every household receives adequate quantity (55 LPCD) of safe
              drinking water.
            </p>

            <Button
              size="lg"
              onClick={() => scrollToSection("about")}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 font-semibold px-8 py-5 text-base rounded-xl shadow-xl"
              data-testid="button-explore"
            >
              Explore Platform
              <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-lg hover:shadow-xl transition-all group"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div
                  className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${stat.color} mb-2`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-16 lg:py-20 bg-gradient-to-b from-slate-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            <motion.div variants={fadeInUp} className="space-y-5">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                <Activity className="w-4 h-4" />
                About the Initiative
              </div>

              <h2
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
                data-testid="text-about-title"
              >
                Transforming Rural Water Supply with
                <span className="text-blue-600"> Smart Technology</span>
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Jal Jeevan Mission (JJM) is a flagship initiative by the
                  Government of India, aimed at ensuring{" "}
                  <strong>"Har Ghar Jal"</strong> through Functional Household
                  Tap Connections (FHTCs). The mission envisions every rural
                  household having access to{" "}
                  <strong>55 litres per capita per day (LPCD)</strong> of
                  prescribed quality drinking water.
                </p>
                <p>
                  In Maharashtra, the State Water and Sanitation Mission (SWSM)
                  implements JJM with Maharashtra Jeevan Pradhikaran (MJP) and
                  Zilla Parishad (ZP) as key implementation agencies.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                  <div className="text-2xl font-bold text-blue-700">1,006</div>
                  <div className="text-sm text-gray-600">
                    Multi Village Schemes
                  </div>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4">
                  <div className="text-2xl font-bold text-emerald-700">
                    7,830
                  </div>
                  <div className="text-sm text-gray-600">
                    Villages Under MVS
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  Primary Goals
                </h3>
                <ul className="space-y-3">
                  {[
                    "Monitor water supply schemes effectively",
                    "Ensure adequate quantity and quality",
                    "Streamline operations across the state",
                    "Detect water shortages or contamination",
                    "Enhance efficiency and accountability",
                  ].map((goal, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium">{index + 1}</span>
                      </div>
                      <span className="text-white/90 text-sm">{goal}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-white/60 mb-1">
                        MJP Coverage
                      </div>
                      <div className="text-xl font-bold">389 MVS</div>
                      <div className="text-xs text-cyan-300">
                        6,094 villages
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-white/60 mb-1">
                        ZP Coverage
                      </div>
                      <div className="text-xl font-bold">617 MVS</div>
                      <div className="text-xs text-cyan-300">
                        1,736 villages
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Layers className="w-4 h-4" />
                System Architecture
              </div>
              <h2
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
                data-testid="text-architecture-title"
              >
                IoT System Architecture
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                SWSM's comprehensive three-layer architecture ensures reliable
                data collection, transmission, and analysis across the entire
                water distribution network.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {architectureLayers.map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 overflow-hidden group">
                  <div
                    className={`bg-gradient-to-br ${layer.color} p-5 text-white`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-white/20 rounded-lg">
                        <layer.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                        Layer {index + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{layer.title}</h3>
                  </div>
                  <CardContent className="p-5">
                    <p className="text-gray-600 mb-3 text-sm">
                      {layer.description}
                    </p>
                    <div className="space-y-2">
                      {layer.items.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* ICCC Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10"
          >
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

              <div className="relative z-10 grid md:grid-cols-2 gap-6 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Monitor className="w-6 h-6 text-cyan-400" />
                    <h3 className="text-xl md:text-2xl font-bold">
                      ICCC - Belapur
                    </h3>
                  </div>
                  <p className="text-white/80 mb-4">
                    The Integrated Command and Control Centre (ICCC) at the
                    State JJM Office serves as the nerve center for centralized
                    monitoring, equipped with advanced hardware and AVEVA PI
                    visualization software.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white/10 px-3 py-1.5 rounded-full text-xs">
                      State-wide View
                    </span>
                    <span className="bg-white/10 px-3 py-1.5 rounded-full text-xs">
                      Real-time Analytics
                    </span>
                    <span className="bg-white/10 px-3 py-1.5 rounded-full text-xs">
                      24/7 Monitoring
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <Mail className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
                    <div className="text-sm font-semibold">Email Alerts</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <MessageSquare className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
                    <div className="text-sm font-semibold">
                      SMS Notifications
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <Bell className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
                    <div className="text-sm font-semibold">In-App Alerts</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <TrendingUp className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
                    <div className="text-sm font-semibold">
                      Escalation Matrix
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Devices Section */}
      <section
        id="devices"
        className="py-16 lg:py-20 bg-gradient-to-b from-emerald-50 via-teal-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-md">
                <Cpu className="w-4 h-4" />
                IoT Devices
              </div>
              <h2
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
                data-testid="text-devices-title"
              >
                Smart Monitoring Devices
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {totalSensors.toLocaleString()} IoT sensors deployed across
                Maharashtra, collecting real-time data on water flow, quality,
                and pressure.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {deviceBreakdown.map((device, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-b from-white to-slate-50 overflow-hidden group">
                  <CardContent className="p-6">
                    <div
                      className={`w-14 h-14 ${device.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <device.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {device.count}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {device.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {device.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Device Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 grid md:grid-cols-3 gap-4"
          >
            {[
              {
                title: "MQTT Protocol",
                description: "Reliable data transmission even in remote areas",
                icon: Radio,
              },
              {
                title: "Modbus Integration",
                description: "Seamless communication with field devices",
                icon: Database,
              },
              {
                title: "Cloud Connected",
                description: "Real-time data sync with centralized platform",
                icon: Cloud,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-100"
              >
                <div className="p-2.5 bg-blue-100 rounded-lg">
                  <item.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center gap-3">
              <img
                src="/images/jal-jeevan-mission-logo.png"
                alt="Jal Jeevan Mission"
                className="h-10 brightness-0 invert"
              />
              <div>
                <div className="font-bold text-sm">SWSM Maharashtra</div>
                <div className="text-xs text-gray-400">
                  IoT Water Monitoring
                </div>
              </div>
            </div>

            <div className="text-center text-gray-400 text-xs">
              State Water and Sanitation Mission
              <br />
              Government of Maharashtra
            </div>

            <div className="text-right">
              <div className="text-xs text-gray-400 mb-1">Powered by</div>
              <div className="font-semibold text-sm text-white">CSTECH AI</div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-6 pt-6 text-center text-xs text-gray-500">
            Jal Jeevan Mission - Ensuring "Har Ghar Jal" for Rural Maharashtra
          </div>
        </div>
      </footer>
    </div>
  );
}

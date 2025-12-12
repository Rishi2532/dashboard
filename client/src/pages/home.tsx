import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Droplets,
  Activity,
  Shield,
  Users,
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
  Layers
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { icon: Cpu, value: "3,983", label: "IoT Sensors Deployed", color: "from-blue-500 to-cyan-500" },
    { icon: Home, value: "1,238", label: "Villages Covered", color: "from-emerald-500 to-teal-500" },
    { icon: Building2, value: "1,585", label: "ESRs Monitored", color: "from-purple-500 to-pink-500" },
    { icon: Users, value: "27.9L+", label: "Households Served", color: "from-orange-500 to-amber-500" }
  ];

  const deviceBreakdown = [
    { icon: Waves, name: "Flow Meters", count: "1,480", description: "High-precision water flow measurement", color: "bg-blue-500" },
    { icon: Droplets, name: "Residual Chlorine Analysers", count: "1,445", description: "Water quality monitoring (0.2-0.5 mg/L)", color: "bg-green-500" },
    { icon: Gauge, name: "Pressure Transmitters", count: "1,058", description: "Network pressure monitoring (0.2-0.7 Bar)", color: "bg-purple-500" }
  ];

  const features = [
    { 
      icon: Globe, 
      title: "State-Wide Monitoring", 
      description: "Real-time monitoring across all Maharashtra divisions with enterprise dashboards"
    },
    { 
      icon: BarChart3, 
      title: "LPCD Metrics", 
      description: "Track water consumption per capita (55 LPCD target) at village and scheme level"
    },
    { 
      icon: AlertTriangle, 
      title: "Anomaly Detection", 
      description: "Automatic alerts for water shortages, contamination, and system failures"
    },
    { 
      icon: Bell, 
      title: "Multi-Channel Alerts", 
      description: "SMS, email, and in-app notifications with escalation matrix"
    },
    { 
      icon: Eye, 
      title: "Real-time Visualization", 
      description: "Interactive dashboards for scheme-wise, ESR-level, and region-wise monitoring"
    },
    { 
      icon: TrendingUp, 
      title: "Predictive Analytics", 
      description: "AI-powered insights for maintenance planning and demand forecasting"
    }
  ];

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Residual Chlorine Analysers", "Pressure Sensors"],
      description: "Sensor-enabled devices deployed across villages transmitting via MQTT protocol",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: Radio,
      title: "Communication Layer",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description: "Data routing through MQTT adapters with load balancing for all villages",
      color: "from-teal-600 to-teal-800"
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization Tools"],
      description: "Integrated Command and Control Centre at State JJM Office, Belapur",
      color: "from-purple-600 to-purple-800"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/95 backdrop-blur-md shadow-lg py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/jal-jeevan-mission-logo.png"
                alt="Jal Jeevan Mission"
                className="h-12 md:h-14"
                data-testid="img-header-logo"
              />
              <div className={`hidden md:block transition-colors ${isScrolled ? "text-gray-900" : "text-white"}`}>
                <h1 className="text-lg font-bold">SWSM Maharashtra</h1>
                <p className="text-xs opacity-80">IoT Water Monitoring System</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              {["About", "Architecture", "Devices", "Features"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    isScrolled ? "text-gray-700" : "text-white/90"
                  }`}
                  data-testid={`nav-${item.toLowerCase()}`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation("/user-login")}
                className={`${isScrolled ? "border-blue-600 text-blue-600" : "border-white text-white"} bg-transparent hover:bg-blue-600 hover:text-white`}
                data-testid="button-user-login"
              >
                User Login
              </Button>
              <Button
                size="sm"
                onClick={() => setLocation("/admin")}
                className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white"
                data-testid="button-admin-login"
              >
                Admin Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.08%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
          </div>
          {/* Animated water droplets */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              >
                <Droplets className="w-4 h-4 text-white/10" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/20">
              <Droplets className="w-5 h-5 text-cyan-400" />
              <span className="text-white/90 font-medium">Jal Jeevan Mission - Har Ghar Jal</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight" data-testid="text-hero-title">
              Smart Water Monitoring
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                for Maharashtra
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
              State Water and Sanitation Mission's IoT-powered platform ensuring every household 
              receives adequate quantity (55 LPCD) of safe drinking water through real-time monitoring 
              and intelligent analytics.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => setLocation("/login")}
                className="bg-white text-blue-900 hover:bg-blue-50 font-semibold px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all"
                data-testid="button-access-portal"
              >
                Access Portal
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("about")}
                className="border-2 border-white/40 text-white bg-white/10 hover:bg-white/20 font-semibold px-8 py-6 text-lg rounded-xl"
                data-testid="button-learn-more"
              >
                Learn More
                <ChevronDown className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all group"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                <Activity className="w-4 h-4" />
                About the Initiative
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight" data-testid="text-about-title">
                Transforming Rural Water Supply with 
                <span className="text-blue-600"> Smart Technology</span>
              </h2>

              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Jal Jeevan Mission (JJM) is a flagship initiative by the Government of India, 
                  aimed at ensuring <strong>"Har Ghar Jal"</strong> through Functional Household 
                  Tap Connections (FHTCs). The mission envisions every rural household having 
                  access to <strong>55 litres per capita per day (LPCD)</strong> of prescribed 
                  quality drinking water.
                </p>
                <p>
                  In Maharashtra, the State Water and Sanitation Mission (SWSM) implements JJM 
                  with Maharashtra Jeevan Pradhikaran (MJP) and Zilla Parishad (ZP) as key 
                  implementation agencies.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5">
                  <div className="text-3xl font-bold text-blue-700">1,006</div>
                  <div className="text-sm text-gray-600">Multi Village Schemes</div>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5">
                  <div className="text-3xl font-bold text-emerald-700">7,830</div>
                  <div className="text-sm text-gray-600">Villages Under MVS</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-400" />
                  Primary Goals
                </h3>
                <ul className="space-y-4">
                  {[
                    "Monitor water supply schemes effectively",
                    "Ensure adequate quantity and quality",
                    "Streamline operations across the state",
                    "Detect water shortages or contamination",
                    "Enhance efficiency and accountability"
                  ].map((goal, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-sm font-medium">{index + 1}</span>
                      </div>
                      <span className="text-white/90">{goal}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm text-white/60 mb-1">MJP Coverage</div>
                      <div className="text-2xl font-bold">389 MVS</div>
                      <div className="text-sm text-cyan-300">6,094 villages</div>
                    </div>
                    <div>
                      <div className="text-sm text-white/60 mb-1">ZP Coverage</div>
                      <div className="text-2xl font-bold">617 MVS</div>
                      <div className="text-sm text-cyan-300">1,736 villages</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Real-time</div>
                    <div className="text-sm text-gray-500">Data Analytics</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Layers className="w-4 h-4" />
                System Architecture
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4" data-testid="text-architecture-title">
                IoT System Architecture
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                SWSM's comprehensive three-layer architecture ensures reliable data collection, 
                transmission, and analysis across the entire water distribution network.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {architectureLayers.map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 overflow-hidden group">
                  <div className={`bg-gradient-to-br ${layer.color} p-6 text-white`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-white/20 rounded-lg">
                        <layer.icon className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                        Layer {index + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold">{layer.title}</h3>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-gray-600 mb-4">{layer.description}</p>
                    <div className="space-y-2">
                      {layer.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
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
            className="mt-12"
          >
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Monitor className="w-8 h-8 text-cyan-400" />
                    <h3 className="text-2xl md:text-3xl font-bold">ICCC - Belapur</h3>
                  </div>
                  <p className="text-white/80 text-lg mb-6">
                    The Integrated Command and Control Centre (ICCC) at the State JJM Office 
                    serves as the nerve center for centralized monitoring, equipped with 
                    advanced hardware and AVEVA PI visualization software.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-white/10 px-4 py-2 rounded-full text-sm">State-wide View</span>
                    <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Real-time Analytics</span>
                    <span className="bg-white/10 px-4 py-2 rounded-full text-sm">24/7 Monitoring</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-xl p-5 text-center">
                    <Mail className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                    <div className="font-semibold">Email Alerts</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-5 text-center">
                    <MessageSquare className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                    <div className="font-semibold">SMS Notifications</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-5 text-center">
                    <Bell className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                    <div className="font-semibold">In-App Alerts</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-5 text-center">
                    <TrendingUp className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                    <div className="font-semibold">Escalation Matrix</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Devices Section */}
      <section id="devices" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Cpu className="w-4 h-4" />
                IoT Devices
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4" data-testid="text-devices-title">
                Smart Monitoring Devices
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                3,983 IoT sensors deployed across Maharashtra, collecting real-time data on 
                water flow, quality, and pressure.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {deviceBreakdown.map((device, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-b from-white to-slate-50 overflow-hidden group">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 ${device.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <device.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-gray-900 mb-2">{device.count}</div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{device.name}</h3>
                    <p className="text-gray-600">{device.description}</p>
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
            className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { title: "MQTT Protocol", description: "Reliable data transmission even in remote areas", icon: Radio },
              { title: "Modbus Integration", description: "Seamless communication with field devices", icon: Database },
              { title: "Cloud Connected", description: "Real-time data sync with centralized platform", icon: Cloud }
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <item.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <BarChart3 className="w-4 h-4" />
                Platform Features
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4" data-testid="text-features-title">
                Comprehensive Monitoring
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Interactive dashboards providing state-wise, region-wise, scheme-wise, and 
                ESR-level monitoring with real-time data filtering.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border border-gray-100 bg-white group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                      <feature.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-cta-title">
              Access the Portal
            </h2>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join the mission to ensure every household in Maharashtra receives 
              clean and reliable water. Access real-time data and analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setLocation("/admin")}
                className="bg-white text-blue-900 hover:bg-blue-50 font-semibold px-8 py-6 text-lg rounded-xl shadow-xl"
                data-testid="button-cta-admin"
              >
                <Shield className="w-5 h-5 mr-2" />
                Admin Login
              </Button>
              <Button
                size="lg"
                onClick={() => setLocation("/user-login")}
                variant="outline"
                className="border-2 border-white/40 text-white bg-white/10 hover:bg-white/20 font-semibold px-8 py-6 text-lg rounded-xl"
                data-testid="button-cta-user"
              >
                <Users className="w-5 h-5 mr-2" />
                User Login
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="flex items-center gap-3">
              <img
                src="/images/jal-jeevan-mission-logo.png"
                alt="Jal Jeevan Mission"
                className="h-12 brightness-0 invert"
              />
              <div>
                <div className="font-bold">SWSM Maharashtra</div>
                <div className="text-sm text-gray-400">IoT Water Monitoring</div>
              </div>
            </div>
            
            <div className="text-center text-gray-400 text-sm">
              State Water and Sanitation Mission<br />
              Government of Maharashtra
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-1">Powered by</div>
              <div className="font-semibold text-white">CSTECH AI</div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
            Jal Jeevan Mission - Ensuring "Har Ghar Jal" for Rural Maharashtra
          </div>
        </div>
      </footer>
    </div>
  );
}

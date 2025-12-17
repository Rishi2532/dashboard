import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import {
  Shield,
  LogIn,
  Droplets,
  Activity,
  Gauge,
  Waves,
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
  Sparkles,
  Globe,
  Zap,
  Target,
  BarChart3,
  Clock,
  MapPin,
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

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);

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

  const fullyCompletedVillages = regionSummary?.fully_completed_villages || 0;
  const partialVillages = villages - fullyCompletedVillages;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    {
      icon: Cpu,
      value: totalSensors.toLocaleString(),
      label: "IoT Sensors",
      color: "from-cyan-400 to-blue-500",
    },
    {
      icon: Home,
      value: villages.toLocaleString(),
      label: "Villages",
      color: "from-emerald-400 to-teal-500",
    },
    {
      icon: Building2,
      value: esrs.toLocaleString(),
      label: "ESRs",
      color: "from-violet-400 to-purple-500",
    },
    {
      icon: Users,
      value: "27.9L+",
      label: "Households",
      color: "from-orange-400 to-rose-500",
    },
  ];

  const features = [
    {
      icon: Activity,
      title: "Real-time Monitoring",
      description: "24/7 live tracking of water flow, pressure, and quality across all regions",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "AI-powered insights and predictive maintenance for optimal performance",
      color: "from-violet-500 to-purple-400",
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description: "Automated notifications for anomalies, leakages, and quality issues",
      color: "from-orange-500 to-amber-400",
    },
    {
      icon: Globe,
      title: "State-wide Coverage",
      description: "Comprehensive monitoring across all Maharashtra divisions",
      color: "from-emerald-500 to-teal-400",
    },
  ];

  const deviceBreakdown = [
    {
      icon: Waves,
      name: "Flow Meters",
      count: flowMeters.toLocaleString(),
      description: "High-precision water flow measurement",
      gradient: "from-blue-600 via-blue-500 to-cyan-400",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      icon: Droplets,
      name: "Chlorine Analysers",
      count: chlorineAnalyzers.toLocaleString(),
      description: "Water quality monitoring (0.2-0.5 mg/L)",
      gradient: "from-emerald-600 via-emerald-500 to-teal-400",
      bgGradient: "from-emerald-500/10 to-teal-500/10",
    },
    {
      icon: Gauge,
      name: "Pressure Sensors",
      count: pressureTransmitters.toLocaleString(),
      description: "Network pressure monitoring (0.2-0.7 Bar)",
      gradient: "from-violet-600 via-violet-500 to-purple-400",
      bgGradient: "from-violet-500/10 to-purple-500/10",
    },
  ];

  const architectureLayers = [
    {
      icon: Cpu,
      title: "Device Layer",
      items: ["Flow Meters", "Chlorine Analysers", "Pressure Sensors"],
      description: "IoT sensors deployed across villages transmitting via MQTT",
      gradient: "from-blue-600 to-cyan-500",
    },
    {
      icon: Radio,
      title: "Communication",
      items: ["MQTT Adapters", "Load Balancer", "Cloud Gateway"],
      description: "Secure data routing with high availability architecture",
      gradient: "from-violet-600 to-purple-500",
    },
    {
      icon: Server,
      title: "ICCC Platform",
      items: ["AVEVA PI System", "Data Analytics", "Visualization"],
      description: "Integrated Command Centre at State JJM Office",
      gradient: "from-emerald-600 to-teal-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white overflow-x-hidden">
      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur opacity-30"></div>
                <img
                  src="/images/jal-jeevan-mission-logo.png"
                  alt="Jal Jeevan Mission"
                  className="relative h-10 md:h-12 w-auto"
                  data-testid="img-header-logo"
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base md:text-lg font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Maharashtra Water Infrastructure
                </h1>
                <p className="text-xs text-slate-500 font-medium">Jal Jeevan Mission</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <Button
                variant="ghost"
                className="hidden md:flex text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                onClick={() => setLocation("/admin")}
                data-testid="button-admin-login"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>
              <Button
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
                onClick={() => setLocation("/user-login")}
                data-testid="button-user-login"
              >
                <LogIn className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Login to Portal</span>
                <span className="sm:hidden">Login</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-200/30 to-cyan-200/30 rounded-full blur-3xl"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className={`space-y-6 md:space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
                <Sparkles className="w-4 h-4" />
                Jal Jeevan Mission Initiative
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-800 bg-clip-text text-transparent">
                  Smart Water
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                  Infrastructure
                </span>
                <br />
                <span className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  for Maharashtra
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
                Real-time IoT monitoring and AI-powered analytics ensuring 
                <span className="font-semibold text-slate-800"> 55 LPCD</span> safe drinking water 
                for every rural household through the Har Ghar Jal initiative.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 text-base px-8 py-6"
                  onClick={() => setLocation("/user-login")}
                  data-testid="button-hero-login"
                >
                  Access Dashboard
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-slate-300 hover:border-slate-400 text-slate-700 hover:bg-slate-50 text-base px-8 py-6"
                  onClick={() => setLocation("/admin")}
                  data-testid="button-hero-admin"
                >
                  <Shield className="w-5 h-5 mr-2" />
                  Admin Portal
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 hover:border-slate-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    data-testid={`stat-${stat.label.toLowerCase()}`}
                  >
                    <div className={`inline-flex p-2 rounded-xl bg-gradient-to-r ${stat.color} mb-2 shadow-lg`}>
                      <stat.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
                    <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                {/* Main Image Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-white/50">
                  <img
                    src="https://images.unsplash.com/photo-1504297050568-910d24c426d3?w=800&h=600&fit=crop"
                    alt="Water Infrastructure"
                    className="w-full h-[400px] md:h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                      <span className="text-emerald-400 text-sm font-semibold">Live Monitoring Active</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      IoT-Enabled Water Management
                    </h3>
                    <p className="text-slate-300 text-sm md:text-base">
                      Connecting rural Maharashtra with smart water infrastructure
                    </p>
                  </div>
                </div>

                {/* Floating Cards */}
                <div className="absolute -left-4 md:-left-8 top-1/4 bg-white rounded-2xl shadow-xl p-4 border border-slate-100 animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">Quality Check</div>
                      <div className="text-xs text-emerald-600 font-medium">All Parameters OK</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 md:-right-8 bottom-1/3 bg-white rounded-2xl shadow-xl p-4 border border-slate-100 animate-bounce" style={{ animationDuration: '4s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">Flow Rate</div>
                      <div className="text-xs text-blue-600 font-medium">98.5% Optimal</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Zap className="w-4 h-4" />
              Platform Capabilities
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
              Intelligent Water
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> Monitoring</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Advanced IoT infrastructure powering Maharashtra's water supply network with real-time insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color}`}></div>
                <CardContent className="p-6 md:p-8">
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${feature.color} mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Visual */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Target className="w-4 h-4" />
                About the Initiative
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                Transforming Rural Water Supply with
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> Smart Technology</span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">Jal Jeevan Mission (JJM)</strong> is a flagship initiative ensuring 
                  <span className="font-semibold text-blue-600"> "Har Ghar Jal"</span> through Functional Household 
                  Tap Connections, providing <strong className="text-slate-800">55 LPCD</strong> of safe drinking water.
                </p>
                <p>
                  Maharashtra's State Water and Sanitation Mission (SWSM) implements JJM with Maharashtra Jeevan 
                  Pradhikaran (MJP) and Zilla Parishad (ZP) as key agencies.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/25">
                  <div className="text-4xl font-bold mb-1">1,006</div>
                  <div className="text-sm text-blue-100 font-medium">Multi Village Schemes</div>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg shadow-emerald-500/25">
                  <div className="text-4xl font-bold mb-1">7,830</div>
                  <div className="text-sm text-emerald-100 font-medium">Villages Under MVS</div>
                </div>
              </div>
            </div>

            {/* Goals Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl transform rotate-2"></div>
              <Card className="relative bg-gradient-to-br from-slate-800 to-slate-900 border-0 shadow-2xl rounded-3xl overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
                <CardContent className="p-8 relative">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/20">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    </div>
                    Primary Goals
                  </h3>
                  <ul className="space-y-4">
                    {[
                      "Monitor water supply schemes effectively",
                      "Ensure adequate quantity and quality",
                      "Streamline operations state-wide",
                      "Detect shortages or contamination",
                      "Enhance efficiency and accountability",
                    ].map((goal, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 text-sm font-bold text-white shadow-lg">
                          {index + 1}
                        </div>
                        <span className="text-slate-300 pt-1">{goal}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
                    <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10">
                      <div className="text-xs text-slate-400 mb-1">MJP Coverage</div>
                      <div className="text-2xl font-bold text-white">389 MVS</div>
                      <div className="text-xs text-emerald-400 mt-1">6,094 villages</div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10">
                      <div className="text-xs text-slate-400 mb-1">ZP Coverage</div>
                      <div className="text-2xl font-bold text-white">617 MVS</div>
                      <div className="text-xs text-emerald-400 mt-1">1,736 villages</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Layers className="w-4 h-4" />
              System Architecture
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Three-Layer IoT
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent"> Architecture</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Robust infrastructure ensuring reliable data collection, transmission, and analysis
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {architectureLayers.map((layer, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className={`bg-gradient-to-r ${layer.gradient} p-6`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <layer.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm text-white font-semibold backdrop-blur-sm">
                      Layer {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{layer.title}</h3>
                </div>
                <CardContent className="p-6 bg-gradient-to-b from-slate-50 to-white">
                  <p className="text-sm text-slate-600 mb-5">{layer.description}</p>
                  <div className="space-y-2">
                    {layer.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm text-slate-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ICCC Section */}
          <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center relative">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/25">
                    <Monitor className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">ICCC - Belapur</h3>
                    <p className="text-cyan-400 text-sm font-medium">Integrated Command Center</p>
                  </div>
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  The nerve center for centralized monitoring at State JJM Office, equipped with 
                  advanced hardware and AVEVA PI visualization software for state-wide oversight.
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {["State-wide View", "Real-time Analytics", "24/7 Monitoring"].map((tag, i) => (
                    <span key={i} className="bg-white/10 px-4 py-2 rounded-full text-sm text-white font-medium border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Completed Schemes</span>
                      <span className="text-emerald-400 font-bold">{fullyCompletedSchemes.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Partial Schemes</span>
                      <span className="text-amber-400 font-bold">{partialSchemes.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Completed Villages</span>
                      <span className="text-blue-400 font-bold">{fullyCompletedVillages.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Partial Villages</span>
                      <span className="text-violet-400 font-bold">{partialVillages.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Mail, label: "Email Alerts", desc: "Instant notifications" },
                  { icon: MessageSquare, label: "SMS Updates", desc: "Mobile alerts" },
                  { icon: Bell, label: "In-App Alerts", desc: "Dashboard notifications" },
                  { icon: TrendingUp, label: "Escalation", desc: "Auto-escalation matrix" },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-300 group">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 mb-3 group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="text-white font-semibold mb-1">{item.label}</div>
                    <div className="text-xs text-slate-400">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Devices Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Cpu className="w-4 h-4" />
              IoT Devices
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Smart Monitoring
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent"> Devices</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive IoT network enabling real-time water quality and quantity monitoring
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {deviceBreakdown.map((device, index) => (
              <Card
                key={index}
                className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br ${device.bgGradient}`}
              >
                <CardContent className="p-8">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${device.gradient} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <device.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{device.name}</h3>
                  <div className={`text-5xl font-bold bg-gradient-to-r ${device.gradient} bg-clip-text text-transparent mb-3`}>
                    {device.count}
                  </div>
                  <p className="text-slate-600">{device.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Monitor Your Region?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Access real-time insights, analytics, and comprehensive water infrastructure data for Maharashtra
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-slate-100 shadow-xl text-lg px-10 py-6 font-semibold"
              onClick={() => setLocation("/user-login")}
              data-testid="button-cta-login"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Login to Dashboard
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-10 py-6 font-semibold"
              onClick={() => setLocation("/admin")}
              data-testid="button-cta-admin"
            >
              <Shield className="w-5 h-5 mr-2" />
              Admin Access
            </Button>
          </div>
        </div>
      </section>

      {/* Links Section */}
      <section className="py-12 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Important Links</h3>
          <div className="flex flex-wrap gap-4">
            {[
              { href: "https://jaljeevanmission.gov.in/", label: "JJM Portal", icon: Globe },
              { href: "https://ejalshakti.gov.in/", label: "eJalShakti", icon: Droplets },
              { href: "https://swsm.maharashtra.gov.in/", label: "SWSM Maharashtra", icon: MapPin },
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-white px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200 hover:border-blue-300"
              >
                <link.icon className="w-4 h-4 text-blue-600" />
                <span className="text-slate-700 font-medium group-hover:text-blue-600 transition-colors">{link.label}</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex items-center gap-4">
              <img
                src="/images/jal-jeevan-mission-logo.png"
                alt="Jal Jeevan Mission"
                className="h-14 w-auto bg-white rounded-lg p-2"
              />
              <div>
                <div className="font-bold text-lg">State Water and Sanitation Mission</div>
                <div className="text-sm text-slate-400">Water Supply & Sanitation Dept., Govt. of Maharashtra</div>
              </div>
            </div>
            <div className="md:text-right">
              <div className="text-slate-400 text-sm mb-2">
                Content owned by SWSM, Maharashtra
              </div>
              <div className="text-slate-500 text-xs">
                Powered by CSTECH AI
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

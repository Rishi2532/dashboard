import { Button } from "../ui/button";
import {
  UserCircle,
  Settings,
  Droplet,
  LogOut,
  DropletIcon,
  Globe,
  Moon,
  Sun,
  Home,
  GitBranchPlus,
  MapPin,
  BarChart2,
  PieChart,
  Flame,
  Gauge,
  Wifi,
  Menu,
  HelpCircle,
  FileText,
  MessageSquare,
  ChevronDown,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import Sidebar from "./sidebar";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { LanguageSelectorMinimal } from "../ui/language-selector";
import { useTranslation } from "../../contexts/TranslationContext";
import { TranslatedText } from "../ui/translated-text";
import { useTheme } from "../theme/theme-provider";
import { useChatbot } from "../../contexts/ChatbotContext";

interface AuthStatusResponse {
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { openChatbot } = useChatbot();

  const { data: authData } = useQuery<AuthStatusResponse>({
    queryKey: ["/api/auth/status"],
    refetchOnWindowFocus: false,
  });

  const [, setLocation] = useLocation();
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error("Logout failed");
      }
      return response.json();
    },
    onSuccess: () => {
      window.location.href = "/login";
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="sticky top-0 z-[9999] overflow-visible">
      {/* Main Header */}
      <div className="bg-[#1a365d] shadow-lg">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Section - Logo & Title */}
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <Sidebar />
              </div>
              <div className="hidden lg:block">
                <Sidebar />
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-white rounded-lg p-1.5 shadow-sm">
                  <img
                    src="/images/jal-jeevan-mission-logo.png"
                    alt="Jal Jeevan Mission"
                    className="h-10 w-10 object-contain"
                  />
                </div>

                <div>
                  <h1 className="font-semibold text-sm sm:text-base text-white tracking-wide flex items-center gap-2">
                    <TranslatedText>
                      STATE WATER AND SANITATION MISSION
                    </TranslatedText>
                    <span className="hidden md:inline-flex px-2 py-0.5 bg-[#2c5282] rounded text-[10px] font-medium text-white/90">
                      MAHARASHTRA
                    </span>
                  </h1>
                  <p className="text-[10px] sm:text-xs text-slate-300 hidden sm:block">
                    <TranslatedText>
                      Water Supply & Sanitation Dept., Govt. of Maharashtra
                    </TranslatedText>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Section - Actions */}
            <div className="flex items-center gap-2">
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-slate-300 hover:text-white hover:bg-white/10 h-8 w-8 p-0"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </div>

              {authData?.isLoggedIn && !authData?.isAdmin && (
                <Link href="/helpdesk/raise-issue">
                  <Button
                    size="sm"
                    className="hidden sm:flex bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs"
                  >
                    <HelpCircle className="h-3.5 w-3.5 mr-1" />
                    Help Desk
                  </Button>
                </Link>
              )}

              {authData?.isAdmin && (
                <>
                  <Link href="/helpdesk/track-tickets">
                    <Button
                      size="sm"
                      variant="outline"
                      className="hidden sm:flex bg-transparent border-slate-500 text-white hover:bg-white/10 h-8 text-xs"
                    >
                      <FileText className="h-3.5 w-3.5 mr-1" />
                      Track Issues
                    </Button>
                  </Link>
                  <Link href="/admin">
                    <Button
                      size="sm"
                      className="hidden sm:flex bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs"
                    >
                      <Settings className="h-3.5 w-3.5 mr-1" />
                      Admin
                    </Button>
                  </Link>
                </>
              )}

              <Button
                size="sm"
                className="bg-rose-600 hover:bg-rose-700 text-white h-8 w-8 p-0"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="hidden lg:block bg-[#2563eb]">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-0 h-10">
            <Link href="/home">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <Home className="h-3.5 w-3.5 mr-1.5" />
                Home
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <BarChart2 className="h-3.5 w-3.5 mr-1.5" />
                Dashboard
              </Button>
            </Link>
            <Link href="/schemes">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <GitBranchPlus className="h-3.5 w-3.5 mr-1.5" />
                Schemes
              </Button>
            </Link>
            <Link href="/regions">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <MapPin className="h-3.5 w-3.5 mr-1.5" />
                Regions
              </Button>
            </Link>
            <Link href="/reports">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <BarChart2 className="h-3.5 w-3.5 mr-1.5" />
                Reports
              </Button>
            </Link>
            <Link href="/hierarchy">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <PieChart className="h-3.5 w-3.5 mr-1.5" />
                Heatmap
              </Button>
            </Link>

            {/* LPCD Dropdown */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <Droplet className="h-3.5 w-3.5 mr-1.5" />
                LPCD
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
              <div className="absolute top-full left-0 mt-0 w-40 bg-white rounded-b-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 overflow-hidden border border-slate-200">
                <Link href="/lpcd">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-slate-700 hover:bg-blue-50 hover:text-blue-700 px-4 h-10 text-xs rounded-none"
                  >
                    <Droplet className="h-3.5 w-3.5 mr-2 text-blue-600" />
                    Village LPCD
                  </Button>
                </Link>
                <Link href="/scheme-lpcd">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-slate-700 hover:bg-blue-50 hover:text-blue-700 px-4 h-10 text-xs rounded-none"
                  >
                    <GitBranchPlus className="h-3.5 w-3.5 mr-2 text-blue-600" />
                    Scheme LPCD
                  </Button>
                </Link>
              </div>
            </div>

            <Link href="/chlorine">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <Flame className="h-3.5 w-3.5 mr-1.5" />
                Chlorine
              </Button>
            </Link>
            <Link href="/pressure">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <Gauge className="h-3.5 w-3.5 mr-1.5" />
                Pressure
              </Button>
            </Link>
            <Link href="/water-consumption">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <Droplet className="h-3.5 w-3.5 mr-1.5" />
                Water
              </Button>
            </Link>
            <Link href="/communication-status">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 h-10 px-4 text-xs font-medium rounded-none border-b-2 border-transparent hover:border-white/50"
              >
                <Wifi className="h-3.5 w-3.5 mr-1.5" />
                Communication
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={openChatbot}
              className="bg-emerald-500 hover:bg-emerald-600 text-white h-8 px-4 text-xs font-medium ml-3 rounded-md"
              data-testid="button-header-chatbot"
            >
              <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
              जलमित्र
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#1e40af] border-t border-blue-600">
          <div className="px-4 py-2 space-y-0.5 max-h-[60vh] overflow-y-auto">
            <Link href="/home" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <BarChart2 className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link href="/schemes" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <GitBranchPlus className="h-4 w-4 mr-2" />
                Schemes
              </Button>
            </Link>
            <Link href="/regions" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Regions
              </Button>
            </Link>
            <Link href="/reports" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <BarChart2 className="h-4 w-4 mr-2" />
                Reports
              </Button>
            </Link>
            <Link href="/hierarchy" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <PieChart className="h-4 w-4 mr-2" />
                Heatmap
              </Button>
            </Link>
            <Link href="/lpcd" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <Droplet className="h-4 w-4 mr-2" />
                Village LPCD
              </Button>
            </Link>
            <Link
              href="/scheme-lpcd"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <GitBranchPlus className="h-4 w-4 mr-2" />
                Scheme LPCD
              </Button>
            </Link>
            <Link href="/chlorine" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <Flame className="h-4 w-4 mr-2" />
                Chlorine
              </Button>
            </Link>
            <Link href="/pressure" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <Gauge className="h-4 w-4 mr-2" />
                Pressure
              </Button>
            </Link>
            <Link
              href="/water-consumption"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <Droplet className="h-4 w-4 mr-2" />
                Water
              </Button>
            </Link>
            <Link
              href="/communication-status"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-white hover:bg-white/10 h-10"
              >
                <Wifi className="h-4 w-4 mr-2" />
                Communication
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={() => {
                openChatbot();
                setIsMobileMenuOpen(false);
              }}
              className="w-full justify-start bg-emerald-600 hover:bg-emerald-700 text-white h-10 mt-2"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              जलमित्र
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

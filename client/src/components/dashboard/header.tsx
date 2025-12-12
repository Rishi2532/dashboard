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
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Get theme context
  const { theme, toggleTheme } = useTheme();

  // Get chatbot context
  const { openChatbot } = useChatbot();

  // Check if user is admin
  const { data: authData } = useQuery<AuthStatusResponse>({
    queryKey: ["/api/auth/status"],
    refetchOnWindowFocus: false,
  });

  // Handle logout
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
      // Redirect to the login page after logout
      window.location.href = "/login";
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="sticky top-0 z-[9999] overflow-visible shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-r from-[#03396c] via-[#05529c] to-[#0369a1]"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30"></div>
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20 gap-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="mr-4">
                <Sidebar />
              </div>

              <div className="mr-5 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-md opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className="relative bg-white rounded-full p-1 shadow-lg">
                  <img
                    src="/images/jal-jeevan-mission-logo.png"
                    alt="Jal Jeevan Mission"
                    className="h-12 rounded-full"
                  />
                </div>
              </div>

              <div className="space-y-0.5">
                <h1 className="font-bold text-lg sm:text-xl text-white tracking-wide flex items-center gap-2">
                  <TranslatedText>
                    STATE WATER AND SANITATION MISSION
                  </TranslatedText>
                  <span className="hidden md:inline-flex px-2 py-0.5 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full text-[10px] font-semibold text-cyan-200 border border-cyan-400/30">
                    MAHARASHTRA
                  </span>
                </h1>
                <p className="text-xs text-blue-200 hidden sm:flex items-center gap-2">
                  <span className="flex items-center gap-1.5">
                    <DropletIcon className="h-3 w-3 text-cyan-300" />
                    <TranslatedText>
                      Water Supply & Sanitation Dept., Govt. of Maharashtra
                    </TranslatedText>
                  </span>
                  <span className="bg-gradient-to-r from-pink-600/40 to-purple-600/40 px-2 py-0.5 rounded-full text-[10px] border border-pink-400/30 font-semibold text-pink-200">
                    Developed by CSTECH<sup>Ai</sup>
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Language selector */}
            {/* <div className="flex items-center mr-2 px-2 py-1 bg-blue-700/30 backdrop-blur-sm rounded-md border border-white/10">
              <Globe className="h-4 w-4 text-blue-100 mr-2" />
              <LanguageSelectorMinimal />
            </div>
 */}
            {/* Theme toggle button */}
            {/* <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-2"
              title={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 transition-all duration-300" />
              ) : (
                <Sun className="h-4 w-4 transition-all duration-300" />
              )}
            </Button> */}

            {/* Mobile Menu Button */}
            <div className="lg:hidden mr-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-2 h-8"
                title="Menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </div>

            {/* Help Desk button for regular users */}
            {authData?.isLoggedIn && !authData?.isAdmin && (
              <Link href="/helpdesk/raise-issue">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
                >
                  <HelpCircle className="h-3.5 w-3.5 mr-1.5" />
                  <span className="text-xs font-medium">Help Desk</span>
                </Button>
              </Link>
            )}

            {/* Track Issues button for admin */}
            {authData?.isAdmin && (
              <Link href="/helpdesk/track-tickets">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
                >
                  <FileText className="h-3.5 w-3.5 mr-1.5" />
                  <span className="text-xs font-medium">Track Issues</span>
                </Button>
              </Link>
            )}

            {/* Only show Admin button if user is admin */}
            {authData?.isAdmin && (
              <Link href="/admin">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
                >
                  <Settings className="h-3.5 w-3.5 mr-1.5" />
                  <span className="text-xs font-medium">Admin</span>
                </Button>
              </Link>
            )}

            <div className="ml-3 pl-3 border-l border-white/20">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white shadow-lg border border-white/20 transition-all hover:scale-105"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Bar Below Title */}
        <div className="hidden lg:flex items-center justify-center space-x-1.5 pb-4 pt-1">
          <Link href="/home">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Home"
            >
              <Home className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Home</span>
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Dashboard"
            >
              <BarChart2 className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Dashboard</span>
            </Button>
          </Link>
          <Link href="/schemes">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Schemes"
            >
              <GitBranchPlus className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Schemes</span>
            </Button>
          </Link>
          <Link href="/regions">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Regions"
            >
              <MapPin className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Regions</span>
            </Button>
          </Link>
          <Link href="/reports">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Reports"
            >
              <BarChart2 className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Reports</span>
            </Button>
          </Link>
          <Link href="/hierarchy">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Hierarchy"
            >
              <PieChart className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Heatmap</span>
            </Button>
          </Link>

          {/* LPCD Dropdown */}
          <div className="relative group">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="LPCD Options"
            >
              <Droplet className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">LPCD</span>
            </Button>

            {/* Dropdown */}
            <div
              className="absolute top-full left-0 mt-1 w-40 
      bg-slate-900/70 backdrop-blur-xl 
      border border-white/20 rounded-lg shadow-lg 
      opacity-0 invisible 
      group-hover:opacity-100 group-hover:visible 
      transition-all duration-200 z-50"
            >
              <div className="py-1">
                <Link href="/lpcd">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-white hover:text-blue-300 px-3 h-8 rounded-md"
                  >
                    <Droplet className="h-3 w-3 mr-2" />
                    Village LPCD
                  </Button>
                </Link>

                <Link href="/scheme-lpcd">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-white hover:text-blue-300 px-3 h-8 rounded-md"
                  >
                    <GitBranchPlus className="h-3 w-3 mr-2" />
                    Scheme LPCD
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <Link href="/chlorine">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Chlorine"
            >
              <Flame className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Chlorine</span>
            </Button>
          </Link>
          <Link href="/pressure">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Pressure"
            >
              <Gauge className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Pressure</span>
            </Button>
          </Link>
          <Link href="/water-consumption">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Water Consumption"
            >
              <Droplet className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Water</span>
            </Button>
          </Link>
          <Link href="/communication-status">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-100 hover:text-white hover:bg-white/15 backdrop-blur-sm px-2.5 h-8 rounded-md transition-all duration-200 hover:scale-[1.02] border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md"
              title="Communication"
            >
              <Wifi className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Communication</span>
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={openChatbot}
            className="
    flex items-center justify-center
    px-3 py-1.5
    h-9
    rounded-xl
    border border-transparent
    bg-pink-500
    text-white
    shadow-md
    backdrop-blur-md
    transition-all duration-300
    hover:bg-pink-600
    hover:scale-105
    hover:shadow-lg
  "
            title="AI Chatbot"
            data-testid="button-header-chatbot"
          >
            <MessageSquare className="h-4 w-4 mr-2 text-white" />
            <span className="text-xs font-semibold tracking-wide">जलमित्र</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-blue-600 backdrop-blur-md border-t border-blue-400/30 shadow-lg">
          <div className="px-4 py-2 space-y-1">
            <Link href="/home" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <BarChart2 className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link href="/schemes" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <GitBranchPlus className="h-4 w-4 mr-2" />
                Schemes
              </Button>
            </Link>
            <Link href="/regions" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Regions
              </Button>
            </Link>
            <Link href="/reports" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <BarChart2 className="h-4 w-4 mr-2" />
                Reports
              </Button>
            </Link>
            <Link href="/hierarchy" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <PieChart className="h-4 w-4 mr-2" />
                Heatmap
              </Button>
            </Link>
            <Link
              href="/lpcd/village"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <Droplet className="h-4 w-4 mr-2" />
                Village LPCD
              </Button>
            </Link>
            <Link
              href="/lpcd/scheme"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <GitBranchPlus className="h-4 w-4 mr-2" />
                Scheme LPCD
              </Button>
            </Link>
            <Link href="/chlorine" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <Flame className="h-4 w-4 mr-2" />
                Chlorine
              </Button>
            </Link>
            <Link href="/pressure" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <Gauge className="h-4 w-4 mr-2" />
                Pressure
              </Button>
            </Link>
            <Link
              href="/communication-status"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
              >
                <Wifi className="h-4 w-4 mr-2" />
                Communication
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                openChatbot();
                setIsMobileMenuOpen(false);
              }}
              className="w-full justify-start text-blue-100 hover:text-white hover:bg-blue-700/50 backdrop-blur-sm px-3 h-10"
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

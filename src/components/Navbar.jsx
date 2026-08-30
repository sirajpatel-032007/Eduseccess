import React, { useState } from "react";
import { 
  GraduationCap, 
  BarChart3, 
  Users, 
  UserCheck, 
  Sparkles, 
  Globe2, 
  Bell, 
  ShieldCheck, 
  Menu, 
  X,
  Target,
  LogOut,
  ChevronDown
} from "lucide-react";

export default function Navbar({ activeTab, setActiveTab, user, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const navItems = [
    { id: "admin", label: "Admin Dashboard", icon: BarChart3 },
    { id: "teacher", label: "Teacher & Mentor", icon: Users },
    { id: "student", label: "Student & Parent", icon: UserCheck },
    { id: "predictor", label: "AI Simulator", icon: Sparkles, badge: "Live Demo" },
    { id: "scenarios", label: "Real Scenarios", icon: Globe2 },
    { id: "sdg4", label: "SDG 4 Hub", icon: Target, badge: "UN Goal" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand & Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab(user ? user.role : "admin")}
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-950"></span>
              </span>
            </div>
            
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold font-heading bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                  EduSuccess <span className="text-indigo-400">AI</span>
                </span>
                <span className="px-2 py-0.5 text-[9px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full">
                  SIH 2024
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-tight hidden sm:block">
                Dropout Prediction & Intervention Ecosystem
              </p>
            </div>
          </div>

          {/* 3 Core Dashboard Tabs */}
          <div className="hidden xl:flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20 font-bold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* User Profile & Logout Action Bar */}
          <div className="flex items-center gap-3">
            
            {/* Logged-in User Profile Badge */}
            {user && (
              <div className="relative">
                <div 
                  onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 cursor-pointer transition"
                >
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-8 h-8 rounded-xl object-cover border border-slate-700"
                  />
                  <div className="text-left hidden md:block">
                    <span className="text-xs font-bold text-white block leading-tight">{user.name.split(" ")[0]}</span>
                    <span className="text-[10px] text-indigo-400 capitalize font-medium">{user.role} View</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>

                {/* Role Switcher Dropdown */}
                {showRoleDropdown && (
                  <div className="absolute right-0 mt-2 w-64 glass-card rounded-2xl p-3 shadow-2xl border border-slate-700 z-50 space-y-1">
                    <div className="px-2 py-1 text-[10px] uppercase font-bold text-slate-400">
                      Switch Dashboard View
                    </div>
                    
                    <button
                      onClick={() => {
                        setActiveTab("admin");
                        setShowRoleDropdown(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition"
                    >
                      <BarChart3 className="w-4 h-4 text-indigo-400" />
                      <span>1. Admin Dashboard</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("teacher");
                        setShowRoleDropdown(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition"
                    >
                      <Users className="w-4 h-4 text-purple-400" />
                      <span>2. Teacher Workspace</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("student");
                        setShowRoleDropdown(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition"
                    >
                      <UserCheck className="w-4 h-4 text-emerald-400" />
                      <span>3. Student & Parent Portal</span>
                    </button>

                    <div className="pt-2 border-t border-slate-800">
                      <button
                        onClick={() => {
                          setShowRoleDropdown(false);
                          if (onLogout) onLogout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout to Login Screen</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-slate-800 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "text-slate-300 hover:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}

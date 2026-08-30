import React, { useState } from "react";
import { 
  Search, 
  Bell, 
  Sparkles, 
  Target, 
  ShieldCheck, 
  ChevronDown, 
  LogOut, 
  BarChart3, 
  Users, 
  UserCheck, 
  Menu
} from "lucide-react";

export default function TopHeader({ 
  activeTab, 
  setActiveTab, 
  user, 
  onLogout,
  collapsed,
  setCollapsed
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      
      {/* Left: Mobile sidebar trigger & Global Search */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search students by name, roll number, department, or risk level..."
            className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>
      </div>

      {/* Right: AI Engine Status, Notifications & Role Switcher */}
      <div className="flex items-center gap-3">
        
        {/* Live AI Status */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>AI Engine: Active (94.6% Acc.)</span>
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition relative"
            title="System Early Warning Alerts"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-slate-950 animate-bounce">
              3
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 glass-card rounded-2xl p-4 shadow-2xl border border-slate-700/80 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold text-white">AI Early Warning Alerts</span>
                </div>
                <span className="text-[10px] text-slate-400">3 New Triggers</span>
              </div>

              <div className="space-y-2 mt-3 max-h-72 overflow-y-auto pr-1">
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs">
                  <div className="flex items-center justify-between font-semibold text-rose-300">
                    <span>Pooja Patel (24IT089)</span>
                    <span className="text-[10px] bg-rose-500/20 px-1.5 py-0.5 rounded">Critical (84%)</span>
                  </div>
                  <p className="text-slate-300 mt-1 text-[11px]">Attendance 56%. Emergency financial aid voucher generated.</p>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                  <div className="flex items-center justify-between font-semibold text-amber-300">
                    <span>Rohan Joshi (24CE042)</span>
                    <span className="text-[10px] bg-amber-500/20 px-1.5 py-0.5 rounded">High (88%)</span>
                  </div>
                  <p className="text-slate-300 mt-1 text-[11px]">Fee delay 60 days + Midterm Math backlog. Counselor meeting scheduled.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Role Switcher Dropdown */}
        {user && (
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-white transition"
            >
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-6 h-6 rounded-lg object-cover"
              />
              <span className="hidden sm:inline">{user.name.split(" ")[0]} ({user.role})</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-56 glass-card rounded-2xl p-2.5 shadow-2xl border border-slate-700 z-50 space-y-1">
                <div className="px-2 py-1 text-[10px] uppercase font-bold text-slate-400">
                  Switch Role View
                </div>

                <button
                  onClick={() => {
                    setActiveTab("admin");
                    setShowRoleDropdown(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>1. Admin Dashboard</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab("teacher");
                    setShowRoleDropdown(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <Users className="w-3.5 h-3.5 text-purple-400" />
                  <span>2. Teacher Workspace</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab("student");
                    setShowRoleDropdown(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>3. Student Portal</span>
                </button>

                <div className="pt-1.5 border-t border-slate-800">
                  <button
                    onClick={() => {
                      setShowRoleDropdown(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </header>
  );
}

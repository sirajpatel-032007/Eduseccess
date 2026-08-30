import React from "react";
import { 
  GraduationCap, 
  BarChart3, 
  Users, 
  UserCheck, 
  Sparkles, 
  Target, 
  UploadCloud, 
  HeartHandshake, 
  Clock, 
  BookOpen, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Languages,
  Activity,
  Layers,
  FileSpreadsheet
} from "lucide-react";

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  user, 
  onLogout,
  collapsed,
  setCollapsed
}) {
  const navSections = [
    {
      group: "Role Dashboards",
      items: [
        { id: "admin", label: "Executive Dashboard", icon: BarChart3, badge: "Admin" },
        { id: "teacher", label: "Teacher & Mentor Hub", icon: Users, badge: "Faculty" },
        { id: "student", label: "Student & Parent Portal", icon: UserCheck, badge: "Student" },
      ]
    },
    {
      group: "AI Engine & Telemetry",
      items: [
        { id: "roster", label: "Student Risk Roster", icon: Layers },
        { id: "predictor", label: "AI Prediction Simulator", icon: Sparkles, badge: "Live" },
        { id: "interventions", label: "Intervention Blueprints", icon: HeartHandshake },
        { id: "telemetry", label: "Attendance & Academics", icon: Clock },
      ]
    },
    {
      group: "Governance & Data",
      items: [
        { id: "batch", label: "Batch CSV / Excel Data", icon: FileSpreadsheet },
        { id: "sdg4", label: "UN SDG 4 & Policy Hub", icon: Target },
        { id: "scenarios", label: "Real-World Scenarios", icon: Activity },
      ]
    }
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 z-40 h-screen bg-slate-950/95 border-r border-slate-800/80 backdrop-blur-2xl transition-all duration-300 flex flex-col justify-between ${
        collapsed ? "w-20" : "w-72"
      }`}
    >
      {/* 1. Sidebar Brand Header */}
      <div>
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div 
            onClick={() => setActiveTab(user ? user.role : "admin")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>

            {!collapsed && (
              <div className="overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-bold font-heading text-white tracking-tight">
                    EduSuccess <span className="text-indigo-400">AI</span>
                  </span>
                  <span className="px-1.5 py-0.2 text-[8px] font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">
                    SIH
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 truncate">Dropout Risk Prediction</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition hidden lg:flex"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* 2. Navigation Items List */}
        <div className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-210px)]">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              {!collapsed && (
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  {section.group}
                </div>
              )}

              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/30 font-bold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/80"
                    } ${collapsed ? "justify-center" : ""}`}
                    title={collapsed ? item.label : ""}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-400"}`} />
                    
                    {!collapsed && (
                      <div className="flex-1 flex items-center justify-between truncate">
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                            isActive 
                              ? "bg-white/20 text-white" 
                              : "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Bottom User Profile & Logout */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950 space-y-2">
        {user && !collapsed && (
          <div className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 truncate">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-8 h-8 rounded-xl object-cover border border-slate-700 flex-shrink-0"
              />
              <div className="truncate">
                <span className="text-xs font-bold text-white block leading-tight truncate">{user.name.split(" ")[0]}</span>
                <span className="text-[10px] text-indigo-400 capitalize block truncate">{user.role} Account</span>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        {user && collapsed && (
          <button
            onClick={onLogout}
            className="w-full p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition flex items-center justify-center"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>

    </aside>
  );
}

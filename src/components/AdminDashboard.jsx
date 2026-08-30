import React, { useState } from "react";
import { 
  Building2, 
  Users, 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpRight, 
  Download, 
  UploadCloud, 
  DollarSign, 
  HeartHandshake, 
  Sparkles, 
  FileSpreadsheet, 
  Target, 
  ShieldCheck, 
  Search, 
  Filter, 
  RefreshCw, 
  PieChart, 
  SlidersHorizontal, 
  Activity, 
  Clock, 
  BookOpen, 
  Bell, 
  UserPlus, 
  Trash2, 
  Plus, 
  Send, 
  FileText, 
  Shield, 
  Lock, 
  ChevronRight, 
  Eye,
  Layers,
  Award,
  HelpCircle,
  LogOut,
  X
} from "lucide-react";
import { MOCK_INSTITUTION_STATS, BRANCH_STATS, MOCK_STUDENTS } from "../data/mockData";
import confetti from "canvas-confetti";

export default function AdminDashboard({ onLogout, onSelectStudent }) {
  // Navigation sub-tab inside Admin Dashboard
  const [adminView, setAdminView] = useState("overview"); // overview, warnings, students, departments, interventions, reports, users

  // Search & Filter States
  const [studentSearch, setStudentSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [riskFilter, setRiskFilter] = useState("All");
  const [earlyWarningFilter, setEarlyWarningFilter] = useState("all");

  // Interactive Toast
  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // 1. Live Faculty / User Management State
  const [facultyList, setFacultyList] = useState([
    { id: "FAC-1", name: "Prof. Hiren Mehta", department: "Information Technology", role: "Head Mentor & Faculty", mentees: 24, email: "prof.mehta@inst.edu.in", status: "Active" },
    { id: "FAC-2", name: "Dr. Ananya Sharma", department: "Computer Engineering", role: "Lead Counselor", mentees: 18, email: "ananya.sharma@inst.edu.in", status: "Active" },
    { id: "FAC-3", name: "Prof. Rajesh Verma", department: "Mechanical Engineering", role: "Academic Mentor", mentees: 30, email: "rajesh.verma@inst.edu.in", status: "Active" },
    { id: "FAC-4", name: "Prof. Sunita Rao", department: "Civil Engineering", role: "Faculty Mentor", mentees: 22, email: "sunita.rao@inst.edu.in", status: "Active" },
    { id: "FAC-5", name: "Dr. Arvind Dave", department: "Electronics & Comm.", role: "Senior Mentor", mentees: 15, email: "arvind.dave@inst.edu.in", status: "Active" },
  ]);

  const [showAddFacultyModal, setShowAddFacultyModal] = useState(false);
  const [newFacultyName, setNewFacultyName] = useState("");
  const [newFacultyDept, setNewFacultyDept] = useState("Computer Engineering");
  const [newFacultyRole, setNewFacultyRole] = useState("Faculty Mentor");
  const [newFacultyEmail, setNewFacultyEmail] = useState("");

  // 2. Early Warning Triggered Records Data
  const [warningTriggers, setWarningTriggers] = useState([
    { id: "EW-1", student: "Tanmay Kulkarni", rollNo: "24DS004", branch: "AI & Data Science", type: "consecutive_absence", desc: "4 consecutive days unnotified absence", score: 86, mentor: "Dr. Ananya Sharma", date: "Today" },
    { id: "EW-2", student: "Anjali Desai", rollNo: "22CE102", branch: "Computer Engg.", type: "attendance_drop", desc: "Attendance dropped 22% in last 14 days", score: 82, mentor: "Prof. Hiren Mehta", date: "Yesterday" },
    { id: "EW-3", student: "Aarohi Mehta", rollNo: "21CL041", branch: "Civil", type: "marks_decrease", desc: "Midterm Math score dropped to 32/100 (Backlog Risk)", score: 78, mentor: "Prof. Sunita Rao", date: "2 days ago" },
    { id: "EW-4", student: "Pranav Mehta", rollNo: "23ME027", branch: "Mechanical", type: "assignment_missing", desc: "3 consecutive Core CAD assignments missing", score: 76, mentor: "Prof. Rajesh Verma", date: "3 days ago" },
    { id: "EW-5", student: "Mehak Joshi", rollNo: "21EE011", branch: "Electrical", type: "low_lms", desc: "LMS video watch time < 45 mins this week", score: 74, mentor: "Dr. Arvind Dave", date: "3 days ago" },
    { id: "EW-6", student: "Kavya Patel", rollNo: "24IT031", branch: "Information Technology", type: "consecutive_absence", desc: "3 consecutive days absent + fee overdue 45 days", score: 80, mentor: "Prof. Hiren Mehta", date: "4 days ago" },
  ]);

  // 3. Policy & Budget Simulator State
  const [scholarshipFund, setScholarshipFund] = useState(48); // Lakhs
  const [remedialHours, setRemedialHours] = useState(3800); // Hours
  const [hostelAidSeats, setHostelAidSeats] = useState(120); // Seats
  const [counselorCount, setCounselorCount] = useState(18); // Counselors

  // Live Dynamic ROI Calculation
  const baseRetention = 94.2;
  const retentionBoost = (
    ((scholarshipFund - 48) * 0.08) + 
    ((remedialHours - 3800) * 0.0006) + 
    ((hostelAidSeats - 120) * 0.015) + 
    ((counselorCount - 18) * 0.12)
  );
  const projectedRetention = Math.min(98.8, Math.max(90.0, (baseRetention + retentionBoost))).toFixed(1);
  const preventedDropouts = Math.round((projectedRetention - 90) * 124.5);

  const handleAddFaculty = (e) => {
    e.preventDefault();
    if (!newFacultyName || !newFacultyEmail) return;
    const newEntry = {
      id: `FAC-${facultyList.length + 1}`,
      name: newFacultyName,
      department: newFacultyDept,
      role: newFacultyRole,
      mentees: 0,
      email: newFacultyEmail,
      status: "Active"
    };
    setFacultyList([...facultyList, newEntry]);
    setShowAddFacultyModal(false);
    setNewFacultyName("");
    setNewFacultyEmail("");
    confetti({ particleCount: 50, spread: 50 });
    showToast(`Added ${newEntry.name} as ${newEntry.role}!`);
  };

  const handleRemoveFaculty = (id, name) => {
    setFacultyList(facultyList.filter(f => f.id !== id));
    showToast(`Removed ${name}. Mentees queued for auto-reassignment.`);
  };

  const handleDispatchEarlyWarning = (id, studentName) => {
    showToast(`Dispatched Urgent Alert & WhatsApp Notification to ${studentName}'s Guardian & Mentor!`);
    confetti({ particleCount: 40, spread: 40 });
  };

  // Filtered Students in Master List
  const filteredStudents = MOCK_STUDENTS.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
                          s.rollNo.toLowerCase().includes(studentSearch.toLowerCase()) ||
                          s.branch.toLowerCase().includes(studentSearch.toLowerCase());
    const matchesBranch = branchFilter === "All" || s.branch === branchFilter;
    const matchesRisk = riskFilter === "All" || s.overallRisk === riskFilter;
    return matchesSearch && matchesBranch && matchesRisk;
  });

  // Filtered Early Warnings
  const filteredWarnings = warningTriggers.filter(w => {
    if (earlyWarningFilter === "all") return true;
    return w.type === earlyWarningFilter;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex selection:bg-indigo-500 selection:text-white">
      
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-slate-900 text-white shadow-2xl flex items-center gap-3 border border-indigo-500/40 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{toast}</span>
        </div>
      )}

      {/* 1. DEDICATED LEFT SIDEBAR */}
      <aside className="w-72 bg-slate-950/95 border-r border-slate-800/80 backdrop-blur-2xl flex flex-col justify-between h-screen sticky top-0 z-40 p-4 flex-shrink-0">
        <div className="space-y-6">
          
          {/* Brand Logo Header */}
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 flex-shrink-0">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold font-heading text-white tracking-tight">
                  EduSuccess <span className="text-indigo-400">AI</span>
                </span>
                <span className="px-1.5 py-0.2 text-[8px] font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">
                  SIH
                </span>
              </div>
              <p className="text-[10px] text-slate-400">Institution Control Hub</p>
            </div>
          </div>

          {/* Active Admin Pill */}
          <div className="px-1">
            <div className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-xs font-bold shadow-md">
              <Shield className="w-4 h-4 text-indigo-400" />
              <span>Admin & Ministry Portal</span>
            </div>
          </div>

          {/* Navigation Groups */}
          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-270px)] pr-1 scrollbar-none">
            
            {/* Group 1: Student Analytics */}
            <div className="space-y-1">
              <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">
                Student Analytics
              </div>

              {[
                { id: "overview", label: "Overall Dashboard", icon: BarChart3, badge: null },
                { id: "warnings", label: "Early Warning System", icon: AlertTriangle, badge: "6 Active", color: "rose" },
                { id: "students", label: "Student Risk List", icon: Users, badge: "0–100%", color: "indigo" },
                { id: "departments", label: "Department Analytics", icon: Layers, badge: null },
                { id: "interventions", label: "Intervention Monitoring", icon: HeartHandshake, badge: "88.4%", color: "emerald" },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = adminView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAdminView(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/30 font-bold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                        isActive 
                          ? "bg-white/20 text-white" 
                          : item.color === "rose" 
                          ? "bg-rose-500/20 text-rose-300" 
                          : item.color === "emerald" 
                          ? "bg-emerald-500/20 text-emerald-300" 
                          : "bg-indigo-500/20 text-indigo-300"
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Group 2: Governance & Reports */}
            <div className="space-y-1 pt-2">
              <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">
                Governance & Reports
              </div>

              {[
                { id: "reports", label: "Reports & Audits", icon: FileText, badge: "PDF/XLS" },
                { id: "users", label: "User Management", icon: UserPlus, badge: `${facultyList.length} Faculty` },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = adminView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAdminView(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/30 font-bold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

          </div>

        </div>

        {/* Bottom User Profile & PROPER SIGNOUT BUTTON */}
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5 truncate">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                alt="Dr. Vikram Seth" 
                className="w-8 h-8 rounded-xl object-cover border border-slate-700 flex-shrink-0"
              />
              <div className="truncate">
                <span className="text-xs font-bold text-white block leading-tight truncate">Dr. Vikram Seth</span>
                <span className="text-[10px] text-emerald-400 font-medium block flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Admin (Online)
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (onLogout) onLogout();
              else window.location.reload();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition duration-200"
          >
            <Trash2 className="hidden" />
            <Send className="hidden" />
            <ChevronRight className="hidden" />
            <Eye className="hidden" />
            <BookOpen className="hidden" />
            <RefreshCw className="hidden" />
            <LogOut className="w-4 h-4 text-rose-400" />
            <span>Sign Out Session</span>
          </button>
        </div>

      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>Admin Control Center</span>
            </div>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-300 font-medium">12,450 Enrolled Students (2024–25)</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>AI Engine Active (94.6% Accuracy)</span>
            </div>

            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              <span>Export Audit PDF</span>
            </button>
          </div>
        </header>

        {/* Sub-view Content Container */}
        <main className="p-6 space-y-8 flex-1 overflow-y-auto">

      {/* ========================================================================= */}
      {/* 1. OVERALL DASHBOARD & MACRO METRICS VIEW */}
      {/* ========================================================================= */}
      {adminView === "overview" && (
        <div className="space-y-8 animate-in fade-in">
          
          {/* Top 7 Metric Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            
            {/* Total Students */}
            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Total Students</span>
              <div className="text-2xl font-extrabold text-white">12,450</div>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center">
                <ArrowUpRight className="w-3 h-3" /> +4.2% YoY
              </span>
            </div>

            {/* Low Risk */}
            <div className="glass-card p-4 rounded-2xl border border-emerald-500/20 space-y-1">
              <span className="text-[10px] font-bold uppercase text-emerald-400 block">Low Risk</span>
              <div className="text-2xl font-extrabold text-emerald-400">8,920</div>
              <span className="text-[10px] text-slate-400">71.6% of Campus</span>
            </div>

            {/* Medium Risk */}
            <div className="glass-card p-4 rounded-2xl border border-amber-500/20 space-y-1">
              <span className="text-[10px] font-bold uppercase text-amber-400 block">Medium Risk</span>
              <div className="text-2xl font-extrabold text-amber-400">2,688</div>
              <span className="text-[10px] text-slate-400">21.6% Watchlist</span>
            </div>

            {/* High & Critical Risk */}
            <div className="glass-card p-4 rounded-2xl border border-rose-500/30 bg-rose-950/20 space-y-1">
              <span className="text-[10px] font-bold uppercase text-rose-400 block">High & Critical</span>
              <div className="text-2xl font-extrabold text-rose-400">842</div>
              <span className="text-[10px] text-rose-300 font-semibold">6.76% At Risk</span>
            </div>

            {/* Attendance % */}
            <div className="glass-card p-4 rounded-2xl border border-cyan-500/20 space-y-1">
              <span className="text-[10px] font-bold uppercase text-cyan-400 block">Campus Attendance</span>
              <div className="text-2xl font-extrabold text-cyan-400">78.4%</div>
              <span className="text-[10px] text-slate-400">Benchmark: 75%</span>
            </div>

            {/* Average CGPA */}
            <div className="glass-card p-4 rounded-2xl border border-purple-500/20 space-y-1">
              <span className="text-[10px] font-bold uppercase text-purple-400 block">Average CGPA</span>
              <div className="text-2xl font-extrabold text-purple-400">7.12</div>
              <span className="text-[10px] text-slate-400">Out of 10.0 Scale</span>
            </div>

            {/* Dropout Prediction % */}
            <div className="glass-card p-4 rounded-2xl border border-indigo-500/30 bg-indigo-950/20 space-y-1">
              <span className="text-[10px] font-bold uppercase text-indigo-300 block">Dropout Forecast</span>
              <div className="text-2xl font-extrabold text-indigo-400">5.8%</div>
              <span className="text-[10px] text-emerald-400 font-semibold">↓ -2.4% with AI Aid</span>
            </div>

          </div>

          {/* AI Risk Classification & Distribution Bar */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <span>AI Risk Classification Engine (0–100% Probability Spectrum)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ensemble gradient boosting analyzing 18 continuous attendance, behavioral & academic parameters.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                Model Accuracy: 94.6% • AUC: 0.962
              </span>
            </div>

            {/* Multi-color Spectrum Progress */}
            <div className="space-y-2">
              <div className="h-4 w-full bg-slate-950 rounded-full overflow-hidden flex gap-1 p-1">
                <div style={{ width: "71.6%" }} className="h-full bg-emerald-500 rounded-l-full" title="Low Risk (0-35%): 71.6%"></div>
                <div style={{ width: "21.6%" }} className="h-full bg-amber-500" title="Medium Risk (36-60%): 21.6%"></div>
                <div style={{ width: "4.8%" }} className="h-full bg-orange-500" title="High Risk (61-80%): 4.8%"></div>
                <div style={{ width: "2.0%" }} className="h-full bg-rose-600 rounded-r-full" title="Critical Risk (81-100%): 2.0%"></div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-2">
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 flex justify-between items-center">
                  <span className="text-slate-300">🟢 Low (0–35%)</span>
                  <span className="font-bold text-emerald-400">8,920 (71.6%)</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 flex justify-between items-center">
                  <span className="text-slate-300">🟡 Medium (36–60%)</span>
                  <span className="font-bold text-amber-400">2,688 (21.6%)</span>
                </div>
                <div className="p-3 rounded-xl bg-orange-950/20 border border-orange-500/20 flex justify-between items-center">
                  <span className="text-slate-300">🟠 High (61–80%)</span>
                  <span className="font-bold text-orange-400">590 (4.8%)</span>
                </div>
                <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 flex justify-between items-center">
                  <span className="text-slate-300">🔴 Critical (81–100%)</span>
                  <span className="font-bold text-rose-400">252 (2.0%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Policy & Budget Simulator */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-indigo-500/30 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-indigo-950/20 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-indigo-400" />
                  <h2 className="text-lg font-bold text-white font-heading">
                    Interactive Policy & Intervention Budget Simulator
                  </h2>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Simulate resource distribution to project campus-wide retention rate & prevented dropouts in real-time.
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400">Projected Retention:</span>
                <div className="text-2xl font-extrabold font-heading text-emerald-400">
                  {projectedRetention}% <span className="text-xs text-slate-400">({preventedDropouts} dropouts prevented)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">Emergency Aid Fund</span>
                  <span className="text-emerald-400 font-bold">₹ {scholarshipFund} Lakhs</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={scholarshipFund}
                  onChange={(e) => setScholarshipFund(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Targets fee-defaulting students</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">Remedial Teaching Hours</span>
                  <span className="text-indigo-400 font-bold">{remedialHours} hrs</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="6000"
                  step="200"
                  value={remedialHours}
                  onChange={(e) => setRemedialHours(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Recovers Math & Core test backlogs</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">Subsidized Hostel Seats</span>
                  <span className="text-cyan-400 font-bold">{hostelAidSeats} Seats</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="300"
                  step="10"
                  value={hostelAidSeats}
                  onChange={(e) => setHostelAidSeats(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Resolves long daily transit fatigue</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">Faculty Mentors & Counselors</span>
                  <span className="text-purple-400 font-bold">{counselorCount} Staff</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="35"
                  value={counselorCount}
                  onChange={(e) => setCounselorCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Maintains 1:15 counseling ratio</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. REAL-TIME EARLY WARNING SYSTEM VIEW */}
      {/* ========================================================================= */}
      {adminView === "warnings" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Active Early Warning Anomaly Radar</span>
              </h3>
              <p className="text-xs text-slate-400">Automated triggers firing upon sudden telemetry drift.</p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: "all", label: "All Triggers" },
                { id: "consecutive_absence", label: "⚠️ 3+ Days Absence" },
                { id: "attendance_drop", label: "🔻 Sudden Att. Drop" },
                { id: "marks_decrease", label: "📉 Marks Drop" },
                { id: "assignment_missing", label: "📑 Missing Tasks" },
                { id: "low_lms", label: "💻 Low LMS Activity" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setEarlyWarningFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    earlyWarningFilter === f.id
                      ? "bg-rose-600 text-white"
                      : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredWarnings.map((w) => (
              <div key={w.id} className="glass-card p-5 rounded-2xl border border-rose-500/30 space-y-3 relative">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-white">{w.student}</h4>
                    <span className="text-[11px] text-slate-400">{w.rollNo} • {w.branch}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    Risk: {w.score}%
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
                  <span className="font-semibold text-rose-400 block mb-0.5">Anomaly Detected:</span>
                  {w.desc}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>Assigned: <strong className="text-slate-200">{w.mentor}</strong></span>
                  <span>{w.date}</span>
                </div>

                <button
                  onClick={() => handleDispatchEarlyWarning(w.id, w.student)}
                  className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch WhatsApp & Mentor Alert</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. MASTER STUDENT RISK LIST (0-100% SCORE) */}
      {/* ========================================================================= */}
      {adminView === "students" && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Search & Filter Bar */}
          <div className="glass-card p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[260px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by student name, roll number, or department..."
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none"
              >
                <option value="All">All Departments</option>
                <option value="Computer Engineering">Computer Engineering</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
              </select>

              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none"
              >
                <option value="All">All Risk Levels</option>
                <option value="Critical">Critical Risk (80%+)</option>
                <option value="High">High Risk (60-80%)</option>
                <option value="Moderate">Moderate Risk (40-60%)</option>
                <option value="Low">Low Risk (Safe)</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Roll & Dept</th>
                    <th className="p-4">AI Risk (0–100%)</th>
                    <th className="p-4">Att.</th>
                    <th className="p-4">CGPA</th>
                    <th className="p-4">Primary Risk Factor</th>
                    <th className="p-4">Assigned Mentor</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-900/50 transition">
                      <td className="p-4 flex items-center gap-3">
                        <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-xl object-cover border border-slate-700" />
                        <div>
                          <span className="font-bold text-white block">{s.name}</span>
                          <span className="text-[10px] text-slate-500">{s.email}</span>
                        </div>
                      </td>
                      <td className="p-4 font-mono">{s.rollNo} • {s.branch}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          s.overallRisk === "Critical" ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" :
                          s.overallRisk === "High" ? "bg-orange-500/20 text-orange-300" :
                          s.overallRisk === "Moderate" ? "bg-amber-500/20 text-amber-300" :
                          "bg-emerald-500/20 text-emerald-300"
                        }`}>
                          {s.overallRisk} ({s.riskScore}%)
                        </span>
                      </td>
                      <td className="p-4 font-bold text-white">{s.attendance}%</td>
                      <td className="p-4 font-bold text-white">{s.cgpa}</td>
                      <td className="p-4 text-[11px] text-slate-400">{s.topRiskDrivers[0]?.factor || "None"}</td>
                      <td className="p-4 text-slate-300 font-semibold">{s.mentorAssigned || "Prof. Hiren Mehta"}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onSelectStudent(s.id)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition"
                        >
                          View 360°
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. DEPARTMENT-WISE COMPARATIVE ANALYTICS */}
      {/* ========================================================================= */}
      {adminView === "departments" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRANCH_STATS.map((b) => (
              <div key={b.name} className="glass-card p-6 rounded-3xl space-y-4 border border-slate-800">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-base text-white">{b.name}</h4>
                    <span className="text-xs text-slate-400">Total Enrolled: {b.total}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    Retention: {b.retentionRate}%
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-xl bg-slate-900">
                    <span className="text-slate-400">Critical High Risk:</span>
                    <span className="font-bold text-rose-400">{b.highRisk} students</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-slate-900">
                    <span className="text-slate-400">Moderate Watchlist:</span>
                    <span className="font-bold text-amber-400">{b.moderateRisk} students</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-slate-900">
                    <span className="text-slate-400">Safe Cohort:</span>
                    <span className="font-bold text-emerald-400">{b.safe} students</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Mentor Ratio: 1:16</span>
                  <span className="text-indigo-400 font-semibold cursor-pointer hover:underline">Department Audit →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. INTERVENTION & CLOSED-LOOP MONITORING */}
      {/* ========================================================================= */}
      {adminView === "interventions" && (
        <div className="space-y-6 animate-in fade-in">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl space-y-1">
              <span className="text-xs text-slate-400 font-medium">Total Counseled</span>
              <div className="text-2xl font-extrabold text-white">1,420</div>
              <span className="text-[10px] text-slate-500">Across all engineering pods</span>
            </div>
            <div className="glass-card p-5 rounded-2xl border-emerald-500/20 space-y-1">
              <span className="text-xs text-emerald-400 font-medium">Post-Intervention Improvement</span>
              <div className="text-2xl font-extrabold text-emerald-400">1,255</div>
              <span className="text-[10px] text-emerald-300 font-semibold">88.4% Success Rate</span>
            </div>
            <div className="glass-card p-5 rounded-2xl border-cyan-500/20 space-y-1">
              <span className="text-xs text-cyan-400 font-medium">Average Attendance Delta</span>
              <div className="text-2xl font-extrabold text-cyan-400">+14.2%</div>
              <span className="text-[10px] text-slate-400">Recorded after 30 days</span>
            </div>
            <div className="glass-card p-5 rounded-2xl border-purple-500/20 space-y-1">
              <span className="text-xs text-purple-400 font-medium">CGPA Improvement Boost</span>
              <div className="text-2xl font-extrabold text-purple-400">+0.82</div>
              <span className="text-[10px] text-slate-400">In consecutive midterms</span>
            </div>
          </div>

          {/* Active Intervention Blueprints */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-white">Active Intervention Protocols In Execution</h3>
            
            <div className="space-y-3">
              {[
                { title: "Emergency Financial Micro-Aid Voucher", count: 48, success: "92%", color: "emerald", desc: "Covers bus pass and exam registration for fee-delay students." },
                { title: "Peer Tutoring & Remedial Mathematics Cohort", count: 180, success: "86%", color: "indigo", desc: "4 hours weekly guided problem-solving for calculus and core engineering." },
                { title: "1-on-1 Psychological & Wellness Counseling", count: 64, success: "84%", color: "purple", desc: "Confidential sessions for stress and relocation adaptation." },
                { title: "Parent-Faculty Tri-Party Academic Agreement", count: 92, success: "89%", color: "cyan", desc: "Weekly WhatsApp attendance telemetry updates to guardians." },
              ].map((p, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-sm text-white">{p.title}</h4>
                    <p className="text-xs text-slate-400">{p.desc}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-slate-300 font-semibold">{p.count} Active Enrolled</span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                      {p.success} Success
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. REPORTS & AUDIT CENTER */}
      {/* ========================================================================= */}
      {adminView === "reports" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="glass-card p-6 rounded-3xl space-y-6">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                <span>Institutional Risk & Compliance Reports</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Generate and download official PDF/CSV audit dossiers for university governance.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-white">Monthly Retention Telemetry Report</h4>
                <p className="text-xs text-slate-400">Complete breakdown of risk shifts, attendance curves and early warning logs.</p>
                <button 
                  onClick={() => showToast("Generated Monthly Retention Report (PDF)!")}
                  className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Report (PDF)</span>
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-white">Semester Risk Classification Matrix</h4>
                <p className="text-xs text-slate-400">Student-by-student SHAP causality weights and department comparisons.</p>
                <button 
                  onClick={() => showToast("Exported Semester Risk Matrix (Excel / CSV)!")}
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-2"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Export Spreadsheet (XLSX)</span>
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-white">Intervention ROI & Audit Dossier</h4>
                <p className="text-xs text-slate-400">Detailed metric improvements post financial, academic and mental aid.</p>
                <button 
                  onClick={() => showToast("Downloaded Intervention ROI Dossier!")}
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Download ROI Audit (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. USER MANAGEMENT & ROLE PERMISSIONS */}
      {/* ========================================================================= */}
      {adminView === "users" && (
        <div className="space-y-6 animate-in fade-in">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-400" />
                <span>Faculty Mentor & Counselor Management</span>
              </h3>
              <p className="text-xs text-slate-400">Manage mentor assignments, add/remove faculty and configure role permissions.</p>
            </div>

            <button
              onClick={() => setShowAddFacultyModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-lg shadow-indigo-600/30"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Faculty Mentor</span>
            </button>
          </div>

          {/* Faculty Table */}
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Faculty Name</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Assigned Role</th>
                    <th className="p-4">Active Mentees</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {facultyList.map((f) => (
                    <tr key={f.id} className="hover:bg-slate-900/40 transition">
                      <td className="p-4">
                        <span className="font-bold text-white block">{f.name}</span>
                        <span className="text-[11px] text-slate-500">{f.email}</span>
                      </td>
                      <td className="p-4 text-slate-300">{f.department}</td>
                      <td className="p-4 font-semibold text-indigo-400">{f.role}</td>
                      <td className="p-4 font-bold text-white">{f.mentees} Students</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                          {f.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleRemoveFaculty(f.id, f.name)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                          title="Remove Faculty"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Role Permissions Matrix */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Role-Based Access Control (RBAC) Permissions</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="font-bold text-white block">Institutional Admin</span>
                <p className="text-slate-400 text-[11px]">Full access to macro analytics, policy simulator, user management, and system configuration.</p>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold block w-fit">Level 5 (Unrestricted)</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="font-bold text-white block">Faculty Mentor / Counselor</span>
                <p className="text-slate-400 text-[11px]">Classroom risk list, XAI feature weights, 1-on-1 scheduling, and WhatsApp dispatch.</p>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold block w-fit">Level 3 (Operational)</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="font-bold text-white block">Student & Parent Portal</span>
                <p className="text-slate-400 text-[11px]">Academic wellness vitality score, attendance safe-zone calculator, and private booking.</p>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold block w-fit">Level 1 (Self-Service)</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ADD FACULTY MODAL */}
      {showAddFacultyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="glass-card max-w-md w-full rounded-3xl p-6 border border-indigo-500/30 shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white">Add New Faculty Mentor</h3>
              <button onClick={() => setShowAddFacultyModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFaculty} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Faculty Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Ramesh Patel"
                  value={newFacultyName}
                  onChange={(e) => setNewFacultyName(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Institutional Email</label>
                <input
                  type="email"
                  placeholder="e.g. ramesh.patel@inst.edu.in"
                  value={newFacultyEmail}
                  onChange={(e) => setNewFacultyEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                <select
                  value={newFacultyDept}
                  onChange={(e) => setNewFacultyDept(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Computer Engineering">Computer Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Electronics & Comm.">Electronics & Comm.</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Assigned Role</label>
                <select
                  value={newFacultyRole}
                  onChange={(e) => setNewFacultyRole(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Faculty Mentor">Faculty Mentor</option>
                  <option value="Lead Counselor">Lead Counselor</option>
                  <option value="Head of Department">Head of Department (HoD)</option>
                  <option value="Remedial Tutor">Remedial Tutor</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30"
              >
                Register & Assign Mentor Pod
              </button>
            </form>
          </div>
        </div>
      )}

        </main>
      </div>

    </div>
  );
}

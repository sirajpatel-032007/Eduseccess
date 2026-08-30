import React, { useState } from "react";
import {
  Users,
  Search,
  AlertTriangle,
  CheckCircle2,
  Clock,
  BookOpen,
  HeartHandshake,
  Send,
  Sparkles,
  X,
  Calendar,
  FileText,
  GraduationCap,
  TrendingDown,
  TrendingUp,
  Sliders,
  LayoutDashboard,
  BrainCircuit,
  Lightbulb,
  LogOut,
  Bell,
  Download,
  Star,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  MessageSquare,
  Layers
} from "lucide-react";
import { MOCK_STUDENTS, INTERVENTION_TEMPLATES } from "../data/mockData";
import confetti from "canvas-confetti";

// ---------- helper ----
function SidebarItem({ icon: Icon, label, badge, badgeColor = "indigo", active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
        active
          ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-600/30"
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/80"
      }`}
    >
      <div className="flex items-center gap-2.5 truncate">
        <Icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-white" : "text-slate-400"}`} />
        <span className="truncate">{label}</span>
      </div>
      {badge && (
        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
          active ? "bg-white/20 text-white" :
          badgeColor === "rose" ? "bg-rose-500/20 text-rose-300" :
          badgeColor === "emerald" ? "bg-emerald-500/20 text-emerald-300" :
          "bg-indigo-500/20 text-indigo-300"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

export default function TeacherDashboard({
  onTriggerIntervention,
  selectedStudentId,
  setSelectedStudentId,
  onLogout
}) {
  const [view, setView] = useState("dashboard"); // dashboard | mentees | counselling | simulator | scenarios
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [activeStudentModal, setActiveStudentModal] = useState(null);
  const [newNoteText, setNewNoteText] = useState("");
  const [toastMessage, setToastMessage] = useState(null);
  const [sandboxAttBoost, setSandboxAttBoost] = useState(0);
  const [sandboxMarksBoost, setSandboxMarksBoost] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState("Tuesday 11:30 AM");
  const [appointmentConfirmed, setAppointmentConfirmed] = useState(false);

  // Counselling sessions state
  const [sessions, setSessions] = useState([
    { id: 1, student: "Arjun Sharma", date: "2024-09-02", time: "11:30 AM", type: "Academic Remedial", status: "Upcoming", notes: "Math backlog support" },
    { id: 2, student: "Priya Patel", date: "2024-09-03", time: "03:00 PM", type: "Wellness Check-in", status: "Upcoming", notes: "Stress & exam anxiety" },
    { id: 3, student: "Rohan Mehta", date: "2024-08-28", time: "10:00 AM", type: "Financial Aid Guidance", status: "Completed", notes: "Fee waiver application helped" },
    { id: 4, student: "Anjali Desai", date: "2024-08-25", time: "02:00 PM", type: "Attendance Recovery Plan", status: "Completed", notes: "Committed to attend 90%+" },
  ]);
  const [newSession, setNewSession] = useState({ student: "", date: "", time: "", type: "Academic Remedial" });
  const [showAddSession, setShowAddSession] = useState(false);

  React.useEffect(() => {
    if (selectedStudentId) {
      const found = students.find(s => s.id === selectedStudentId);
      if (found) { setActiveStudentModal(found); setView("dashboard"); }
    }
  }, [selectedStudentId]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddNote = (studentId) => {
    if (!newNoteText.trim()) return;
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          interventionHistory: [
            { date: new Date().toISOString().split("T")[0], type: "Mentor Note", note: newNoteText, status: "Logged" },
            ...s.interventionHistory
          ]
        };
      }
      return s;
    }));
    setNewNoteText("");
    showToast("Mentor progress note recorded successfully!");
  };

  const handleBookSlot = () => {
    setAppointmentConfirmed(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    showToast(`Session booked for ${selectedSlot}!`);
    setTimeout(() => setAppointmentConfirmed(false), 3000);
  };

  const handleAddSession = (e) => {
    e.preventDefault();
    if (!newSession.student || !newSession.date) return;
    setSessions(prev => [{ id: Date.now(), ...newSession, status: "Upcoming", notes: "" }, ...prev]);
    setNewSession({ student: "", date: "", time: "", type: "Academic Remedial" });
    setShowAddSession(false);
    showToast("Counselling session scheduled!");
    confetti({ particleCount: 40, spread: 50 });
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.branch.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = riskFilter === "All" || s.overallRisk === riskFilter;
    const matchesBranch = branchFilter === "All" || s.branch.toLowerCase().includes(branchFilter.toLowerCase());
    return matchesSearch && matchesRisk && matchesBranch;
  });

  const criticalCount = students.filter(s => s.overallRisk === "Critical").length;

  // ===================================================
  // RENDER
  // ===================================================
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex selection:bg-purple-500/30">

      {/* TOAST */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 p-4 rounded-2xl bg-indigo-600 text-white shadow-2xl border border-indigo-400 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* â”€â”€ LEFT SIDEBAR â”€â”€ */}
      <aside className="w-72 bg-slate-950/95 border-r border-slate-800/70 backdrop-blur-2xl flex flex-col justify-between h-screen sticky top-0 z-40 p-4 flex-shrink-0">
        <div className="space-y-5">

          {/* Brand */}
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/25 flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold font-heading text-white tracking-tight">
                  EduSuccess <span className="text-purple-400">AI</span>
                </span>
                <span className="text-[8px] font-bold bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/30">SIH</span>
              </div>
              <p className="text-[10px] text-slate-400">Faculty Mentor Workspace</p>
            </div>
          </div>

          {/* Role Pill */}
          <div className="px-1">
            <div className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300 text-xs font-bold">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span>Teacher &amp; Mentor Portal</span>
            </div>
          </div>

          {/* Nav items */}
          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-260px)] scrollbar-none">
            <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">Main Navigation</div>

            <SidebarItem icon={LayoutDashboard} label="Student Risk Matrix" active={view === "dashboard"} onClick={() => setView("dashboard")} badge={criticalCount > 0 ? `${criticalCount} Critical` : null} badgeColor="rose" />
            <SidebarItem icon={Users} label="Mentees Directory" active={view === "mentees"} onClick={() => setView("mentees")} badge={`${students.length} Students`} badgeColor="indigo" />
            <SidebarItem icon={Calendar} label="Counselling Sessions" active={view === "counselling"} onClick={() => setView("counselling")} badge={`${sessions.filter(s => s.status === "Upcoming").length} Upcoming`} badgeColor="emerald" />
            <SidebarItem icon={BrainCircuit} label="AI Risk Simulator" active={view === "simulator"} onClick={() => setView("simulator")} />
            <SidebarItem icon={Lightbulb} label="Real-World Scenarios" active={view === "scenarios"} onClick={() => setView("scenarios")} />
          </div>
        </div>

        {/* Bottom: Profile + Sign Out */}
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
              alt="Prof. Hiren Mehta"
              className="w-8 h-8 rounded-xl object-cover border border-slate-700 flex-shrink-0"
            />
            <div className="truncate">
              <span className="text-xs font-bold text-white block truncate">Prof. Hiren Mehta</span>
              <span className="text-[10px] text-purple-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse inline-block"></span> Faculty (Online)
              </span>
            </div>
          </div>
          <button
            onClick={() => { if (onLogout) onLogout(); else window.location.reload(); }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition"
          >
            <LogOut className="w-4 h-4 text-rose-400" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* â”€â”€ MAIN CONTENT â”€â”€ */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">

        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/70 px-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>Faculty Mentor &amp; Counselor Workspace</span>
            </div>
            <span className="text-slate-700">â€¢</span>
            <span className="text-xs text-slate-400 font-medium">A.Y. 2024â€“25</span>
          </div>
          <div className="flex items-center gap-3">
            {criticalCount > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping"></span>
                {criticalCount} Students Need Immediate Intervention
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* â”€â”€ MENTOR PROFILE CARD (always visible) â”€â”€ */}
          <div className="glass-card p-5 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-900/30 via-slate-900/60 to-indigo-900/30 flex flex-wrap items-center gap-5">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
              alt="Prof. Hiren Mehta"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-purple-500 shadow-xl shadow-purple-500/20 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-extrabold text-white font-heading">Prof. Hiren Mehta</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">Faculty Mentor</span>
              </div>
              <p className="text-xs text-slate-400">Department of Information Technology &nbsp;â€¢&nbsp; EduSuccess Engineering College</p>
              <div className="flex flex-wrap gap-3 mt-3">
                {[
                  { label: "Assigned Mentees", value: students.length, color: "indigo" },
                  { label: "Upcoming Sessions", value: sessions.filter(s => s.status === "Upcoming").length, color: "purple" },
                  { label: "Critical Students", value: criticalCount, color: "rose" },
                  { label: "Interventions Done", value: 24, color: "emerald" },
                ].map(({ label, value, color }) => (
                  <div key={label} className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                    color === "rose" ? "bg-rose-500/10 border-rose-500/20 text-rose-300" :
                    color === "emerald" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" :
                    color === "purple" ? "bg-purple-500/10 border-purple-500/20 text-purple-300" :
                    "bg-indigo-500/10 border-indigo-500/20 text-indigo-300"
                  }`}>
                    <span className="font-extrabold text-white mr-1">{value}</span> {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* â”€â”€ VIEW: DASHBOARD (Student Risk Matrix) â”€â”€ */}
          {view === "dashboard" && (
            <div className="space-y-6 animate-in fade-in">
              {/* Filter toolbar */}
              <div className="glass-card p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by student name, roll number, or branch..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {["All", "Critical", "High", "Moderate", "Low"].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setRiskFilter(lvl)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                        riskFilter === lvl
                          ? lvl === "Critical" ? "bg-rose-600 text-white font-bold"
                            : lvl === "High" ? "bg-orange-600 text-white font-bold"
                            : lvl === "Moderate" ? "bg-amber-600 text-white font-bold"
                            : lvl === "Low" ? "bg-emerald-600 text-white font-bold"
                            : "bg-purple-600 text-white font-bold"
                          : "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >{lvl}</button>
                  ))}
                </div>
                <select
                  value={branchFilter}
                  onChange={(e) => setBranchFilter(e.target.value)}
                  className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none"
                >
                  <option value="All">All Branches</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Computer Engineering">Computer Engineering</option>
                  <option value="Electrical">Electrical &amp; Electronics</option>
                </select>
              </div>

              {/* Student Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredStudents.map((student) => {
                  const isCritical = student.overallRisk === "Critical";
                  const isHigh = student.overallRisk === "High";
                  const isModerate = student.overallRisk === "Moderate";
                  return (
                    <div
                      key={student.id}
                      className={`stat-card p-6 rounded-3xl relative flex flex-col justify-between transition-all duration-300 ${
                        isCritical ? "border-rose-500/40 bg-gradient-to-b from-slate-900/90 to-rose-950/20"
                          : isHigh ? "border-orange-500/30 bg-gradient-to-b from-slate-900/90 to-orange-950/10"
                          : isModerate ? "border-amber-500/30"
                          : "border-emerald-500/30"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-700 shadow-md" />
                            <div>
                              <h3 className="font-bold text-white text-base leading-snug">{student.name}</h3>
                              <p className="text-xs text-slate-400 font-mono">{student.rollNo} â€¢ {student.branch}</p>
                            </div>
                          </div>
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            isCritical ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse"
                              : isHigh ? "bg-orange-500/20 text-orange-300 border border-orange-500/40"
                              : isModerate ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          }`}>
                            {student.overallRisk} ({student.riskScore}%)
                          </span>
                        </div>

                        {/* Mini stats */}
                        <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-center">
                          <div>
                            <span className="text-[10px] text-slate-400">Attendance</span>
                            <div className={`text-sm font-bold mt-0.5 ${student.attendance < 75 ? "text-rose-400" : "text-emerald-400"}`}>{student.attendance}%</div>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400">Midterm</span>
                            <div className={`text-sm font-bold mt-0.5 ${student.midtermScore < 40 ? "text-rose-400" : "text-indigo-300"}`}>{student.midtermScore}%</div>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400">LMS Hrs</span>
                            <div className="text-sm font-bold text-purple-300 mt-0.5">{student.lmsEngagementHours}h</div>
                          </div>
                        </div>

                        <div className="mt-4">
                          <span className="text-[10px] font-semibold uppercase text-slate-400 tracking-wider">Top AI Risk Driver:</span>
                          <div className="text-xs text-slate-200 mt-1 flex items-center gap-1.5 font-medium">
                            <span className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0"></span>
                            {student.topRiskDrivers[0]?.factor || "Normal variance"}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center gap-2">
                        <button
                          onClick={() => { setActiveStudentModal(student); }}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition flex items-center justify-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                          360Â° Profile &amp; XAI
                        </button>
                        <button
                          onClick={() => onTriggerIntervention({ student, template: INTERVENTION_TEMPLATES[0] })}
                          className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/30 flex items-center gap-1"
                        >
                          <HeartHandshake className="w-3.5 h-3.5" />
                          Intervene
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* â”€â”€ VIEW: MENTEES DIRECTORY â”€â”€ */}
          {view === "mentees" && (
            <div className="space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-400" /> Mentees Directory
                </h2>
                <span className="text-xs text-slate-400">{students.length} total mentees assigned</span>
              </div>
              <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="p-4">Student</th>
                        <th className="p-4">Roll / Branch</th>
                        <th className="p-4">Risk Level</th>
                        <th className="p-4">Attendance</th>
                        <th className="p-4">CGPA</th>
                        <th className="p-4">Contact</th>
                        <th className="p-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {students.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-900/50 transition">
                          <td className="p-4 flex items-center gap-3">
                            <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-xl object-cover border border-slate-700 flex-shrink-0" />
                            <div>
                              <span className="font-bold text-white block">{s.name}</span>
                              <span className="text-[10px] text-slate-500">{s.email || s.rollNo + "@edu.in"}</span>
                            </div>
                          </td>
                          <td className="p-4 font-mono text-slate-300">{s.rollNo}<br /><span className="text-[10px] text-slate-500">{s.branch}</span></td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              s.overallRisk === "Critical" ? "bg-rose-500/20 text-rose-300" :
                              s.overallRisk === "High" ? "bg-orange-500/20 text-orange-300" :
                              s.overallRisk === "Moderate" ? "bg-amber-500/20 text-amber-300" :
                              "bg-emerald-500/20 text-emerald-300"
                            }`}>{s.overallRisk} ({s.riskScore}%)</span>
                          </td>
                          <td className={`p-4 font-bold ${s.attendance < 75 ? "text-rose-400" : "text-emerald-400"}`}>{s.attendance}%</td>
                          <td className="p-4 font-bold text-white">{s.cgpa}</td>
                          <td className="p-4 text-slate-400 text-[11px]">{s.parentPhone || "+91 98765 XXXXX"}</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => { setActiveStudentModal(s); setView("dashboard"); }}
                              className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold transition"
                            >
                              View 360Â°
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

          {/* â”€â”€ VIEW: COUNSELLING SESSIONS â”€â”€ */}
          {view === "counselling" && (
            <div className="space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-400" /> Counselling Sessions
                </h2>
                <button
                  onClick={() => setShowAddSession(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow-lg shadow-purple-600/30"
                >
                  + Schedule Session
                </button>
              </div>

              {showAddSession && (
                <div className="glass-card p-5 rounded-2xl border border-purple-500/30 space-y-4">
                  <h3 className="text-sm font-bold text-white">New Counselling Session</h3>
                  <form onSubmit={handleAddSession} className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Student Name</label>
                      <input type="text" required value={newSession.student} onChange={e => setNewSession(p => ({...p, student: e.target.value}))} placeholder="e.g. Arjun Sharma" className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Date</label>
                      <input type="date" required value={newSession.date} onChange={e => setNewSession(p => ({...p, date: e.target.value}))} className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Time</label>
                      <input type="time" value={newSession.time} onChange={e => setNewSession(p => ({...p, time: e.target.value}))} className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Session Type</label>
                      <select value={newSession.type} onChange={e => setNewSession(p => ({...p, type: e.target.value}))} className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none">
                        <option>Academic Remedial</option>
                        <option>Wellness Check-in</option>
                        <option>Financial Aid Guidance</option>
                        <option>Attendance Recovery Plan</option>
                        <option>Parent Communication</option>
                      </select>
                    </div>
                    <div className="col-span-2 flex gap-3 justify-end">
                      <button type="button" onClick={() => setShowAddSession(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold transition hover:bg-slate-700">Cancel</button>
                      <button type="submit" className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition">Schedule Session</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Sessions list */}
              <div className="space-y-3">
                {["Upcoming", "Completed"].map(statusGroup => (
                  <div key={statusGroup}>
                    <div className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">{statusGroup}</div>
                    {sessions.filter(s => s.status === statusGroup).map(session => (
                      <div key={session.id} className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <span className="text-sm font-bold text-white">{session.student}</span>
                          <p className="text-[11px] text-slate-400 mt-0.5">{session.type} â€¢ {session.date} at {session.time || "TBD"}</p>
                          {session.notes && <p className="text-[11px] text-slate-500 mt-1 italic">"{session.notes}"</p>}
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          statusGroup === "Upcoming" ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                            : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        }`}>{session.status}</span>
                      </div>
                    ))}
                    {sessions.filter(s => s.status === statusGroup).length === 0 && (
                      <p className="text-xs text-slate-600 italic px-2">No {statusGroup.toLowerCase()} sessions.</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* â”€â”€ VIEW: AI SIMULATOR â”€â”€ */}
          {view === "simulator" && (
            <div className="space-y-6 animate-in fade-in">
              <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-400" /> AI Risk Intervention Simulator
              </h2>
              <div className="glass-card p-6 rounded-3xl space-y-4 border border-indigo-500/30">
                <p className="text-xs text-slate-400">Select any mentee and simulate "What If" interventions to see projected risk score changes in real-time using our Gradient Boosting model.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {students.filter(s => ["Critical","High"].includes(s.overallRisk)).map(s => (
                    <div key={s.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                      <div className="flex items-center gap-3">
                        <img src={s.avatar} alt={s.name} className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
                        <div>
                          <span className="font-bold text-white text-sm">{s.name}</span>
                          <span className={`ml-2 px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            s.overallRisk === "Critical" ? "bg-rose-500/20 text-rose-300" : "bg-orange-500/20 text-orange-300"
                          }`}>{s.overallRisk} {s.riskScore}%</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-400">Attendance: <span className="text-white font-semibold">{s.attendance}%</span> &nbsp;â€¢&nbsp; Midterm: <span className="text-white font-semibold">{s.midtermScore}%</span></div>
                      <button
                        onClick={() => { setActiveStudentModal(s); setView("dashboard"); }}
                        className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Open Interactive Sandbox
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* â”€â”€ VIEW: REAL SCENARIOS â”€â”€ */}
          {view === "scenarios" && (
            <div className="space-y-6 animate-in fade-in">
              <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" /> Real-World Intervention Scenarios
              </h2>
              {[
                { title: "Sudden Attendance Drop â€” Semester Exam Fear", student: "Arjun Sharma (CSE, Sem 5)", risk: "Critical â€“ 89%", outcome: "Emergency counseling + Exam-prep schedule â€” Attendance recovered to 84% within 3 weeks.", tag: "Case Study" },
                { title: "Financial Hardship â€” Fee Default & Dropout Risk", student: "Priya Patel (IT, Sem 3)", risk: "High â€“ 76%", outcome: "Emergency scholarship disbursed â‚¹8,000. Student retained. Now scoring 7.2 CGPA.", tag: "Success" },
                { title: "Consecutive Assignment Neglect â€” Low LMS Hours", student: "Rohan Mehta (Mech, Sem 2)", risk: "Moderate â€“ 62%", outcome: "Peer tutoring group enrolled. LMS engagement raised from 2h â†’ 6h/week.", tag: "Resolved" },
              ].map((sc, i) => (
                <div key={i} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-white">{sc.title}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold flex-shrink-0">{sc.tag}</span>
                  </div>
                  <p className="text-xs text-slate-400">Student: <span className="text-white font-semibold">{sc.student}</span></p>
                  <p className="text-xs text-rose-400 font-semibold">AI Risk at Detection: {sc.risk}</p>
                  <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-300">
                    <span className="font-bold">Outcome: </span>{sc.outcome}
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>

      {/* 360Â° STUDENT MODAL */}
      {activeStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 border border-indigo-500/30 shadow-2xl relative">
            <div className="flex items-start justify-between pb-6 border-b border-slate-800">
              <div className="flex items-center gap-4">
                <img src={activeStudentModal.avatar} alt={activeStudentModal.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500 shadow-xl" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-white font-heading">{activeStudentModal.name}</h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      activeStudentModal.overallRisk === "Critical" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "bg-amber-500/20 text-amber-400"
                    }`}>{activeStudentModal.overallRisk} Risk ({activeStudentModal.riskScore}%)</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Roll: {activeStudentModal.rollNo} â€¢ {activeStudentModal.branch} â€¢ {activeStudentModal.semester}</p>
                  <p className="text-xs text-slate-300 mt-0.5">Parent: {activeStudentModal.parentName} ({activeStudentModal.parentPhone}) â€¢ Preferred: <strong>{activeStudentModal.preferredLanguage}</strong></p>
                </div>
              </div>
              <button onClick={() => setActiveStudentModal(null)} className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition border border-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
              <div className="lg:col-span-7 space-y-6">
                {/* XAI */}
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-indigo-500/20">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <h3 className="text-sm font-bold text-white">Explainable AI (XAI) Attribution</h3>
                    </div>
                    <span className="text-[10px] text-slate-400">SHAP Feature Weights</span>
                  </div>
                  <div className="space-y-3">
                    {activeStudentModal.topRiskDrivers.map((driver, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-300">{driver.factor}</span>
                          <span className="text-indigo-400 font-bold">{driver.weight}% Impact</span>
                        </div>
                        <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${driver.impact === "Critical" ? "bg-rose-500" : driver.impact === "High" ? "bg-orange-500" : "bg-indigo-500"}`}
                            style={{ width: `${driver.weight * 2}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sandbox */}
                <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-indigo-400" /> Live Intervention Sandbox ("What-If")
                    </h3>
                    <span className="text-xs font-bold text-emerald-400">
                      Simulated Risk: {Math.max(12, activeStudentModal.riskScore - (sandboxAttBoost * 1.5 + sandboxMarksBoost * 1.2)).toFixed(0)}%
                    </span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">If student attends +{sandboxAttBoost}% more sessions:</span>
                        <span className="text-emerald-400 font-semibold">+{sandboxAttBoost}%</span>
                      </div>
                      <input type="range" min="0" max="30" value={sandboxAttBoost} onChange={e => setSandboxAttBoost(Number(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">If remedial class boosts midterm marks by:</span>
                        <span className="text-indigo-400 font-semibold">+{sandboxMarksBoost} marks</span>
                      </div>
                      <input type="range" min="0" max="35" value={sandboxMarksBoost} onChange={e => setSandboxMarksBoost(Number(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
                    </div>
                  </div>
                </div>

                {/* Mentor Log */}
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-purple-400" /> Intervention History &amp; Progress Logs
                  </h3>
                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {activeStudentModal.interventionHistory.length > 0 ? (
                      activeStudentModal.interventionHistory.map((item, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-slate-950 text-xs border border-slate-800/80">
                          <div className="flex justify-between font-semibold text-slate-300">
                            <span className="text-indigo-400">{item.type}</span>
                            <span className="text-[10px] text-slate-500">{item.date}</span>
                          </div>
                          <p className="text-slate-300 mt-1 text-[11px]">{item.note}</p>
                        </div>
                      ))
                    ) : <p className="text-xs text-slate-500 italic">No previous intervention logs.</p>}
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <input
                      type="text"
                      placeholder="Add mentor observation note..."
                      value={newNoteText}
                      onChange={e => setNewNoteText(e.target.value)}
                      className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <button onClick={() => handleAddNote(activeStudentModal.id)} className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold">Save</button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                {/* Slot scheduler */}
                <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-3">
                  <div className="flex items-center gap-2 text-purple-300">
                    <Calendar className="w-4 h-4" />
                    <h3 className="text-xs font-bold text-white">Schedule 1-on-1 Mentor Slot</h3>
                  </div>
                  <select value={selectedSlot} onChange={e => setSelectedSlot(e.target.value)} className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white">
                    <option>Tuesday 11:30 AM (Math Remedial Slot)</option>
                    <option>Wednesday 03:00 PM (Counseling Room 204)</option>
                    <option>Friday 10:00 AM (Financial Aid Guidance)</option>
                  </select>
                  <button onClick={handleBookSlot} className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition">
                    {appointmentConfirmed ? "âœ“ Booked & Calendar Invite Sent!" : "Confirm & Send Calendar Invite"}
                  </button>
                </div>

                {/* Intervention templates */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                  <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">Quick Intervention Protocols:</span>
                  {INTERVENTION_TEMPLATES.map(tmpl => (
                    <div
                      key={tmpl.id}
                      onClick={() => { onTriggerIntervention({ student: activeStudentModal, template: tmpl }); setActiveStudentModal(null); }}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-indigo-400 hover:bg-indigo-950/30 cursor-pointer transition"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{tmpl.title}</span>
                        <span className="text-[10px] text-emerald-400 font-semibold">{tmpl.successRate}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{tmpl.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

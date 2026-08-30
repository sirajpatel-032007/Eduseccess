import React, { useState } from "react";
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Clock,
  BookOpen,
  HeartHandshake,
  Calendar,
  ShieldCheck,
  TrendingUp,
  Award,
  AlertCircle,
  HelpCircle,
  MessageSquare,
  ArrowRight,
  Smile,
  Target,
  Play,
  Pause,
  RotateCcw,
  Languages,
  LogOut,
  LayoutDashboard,
  BrainCircuit,
  X
} from "lucide-react";
import confetti from "canvas-confetti";

function SidebarItem({ icon: Icon, label, badge, badgeColor = "cyan", active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
        active
          ? "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-600/30"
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
          "bg-cyan-500/20 text-cyan-300"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

export default function StudentDashboard({ onTriggerIntervention, onLogout }) {
  const [view, setView] = useState("overview"); // overview | tasks | attendance | timer | insights | help | parent
  const [parentMode, setParentMode] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, text: "Attend Engineering Mathematics 10:00 AM lecture", completed: true, subject: "Maths-1" },
    { id: 2, text: "Submit Data Structures Lab Assignment #4 on Moodle", completed: false, subject: "Data Structures" },
    { id: 3, text: "Review 15-min Peer Notes for Digital Electronics", completed: false, subject: "Electronics" },
    { id: 4, text: "Join 1-on-1 Mentor doubt-solving session with Prof. Mehta", completed: false, subject: "Mentorship" },
  ]);
  const [currentAttendance, setCurrentAttendance] = useState(68);
  const [targetAttendance, setTargetAttendance] = useState(75);
  const [totalClassesHeld, setTotalClassesHeld] = useState(40);
  const [showConfidentialHelpModal, setShowConfidentialHelpModal] = useState(false);
  const [helpRequestSubmitted, setHelpRequestSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(1500);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [newTask, setNewTask] = useState("");

  React.useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds(t => t - 1), 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
      confetti({ particleCount: 80, spread: 70 });
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTimer = () => {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const attendedClasses = Math.round((currentAttendance / 100) * totalClassesHeld);
  const requiredClassesToReach = Math.max(0, Math.ceil(
    ((targetAttendance / 100) * totalClassesHeld - attendedClasses) / (1 - (targetAttendance / 100))
  ));

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const next = !t.completed;
        if (next) confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
        return { ...t, completed: next };
      }
      return t;
    }));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: newTask, completed: false, subject: "General" }]);
    setNewTask("");
  };

  const handleHelpSubmit = (e) => {
    e.preventDefault();
    setHelpRequestSubmitted(true);
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => { setShowConfidentialHelpModal(false); setHelpRequestSubmitted(false); }, 2500);
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const wellnessScore = Math.min(100, Math.round((currentAttendance * 0.4) + (completedCount / tasks.length) * 60));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex selection:bg-cyan-500/30">

      {/* ── LEFT SIDEBAR ── */}
      <aside className="w-72 bg-slate-950/95 border-r border-slate-800/70 backdrop-blur-2xl flex flex-col justify-between h-screen sticky top-0 z-40 p-4 flex-shrink-0">
        <div className="space-y-5">

          {/* Brand */}
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold font-heading text-white tracking-tight">
                  EduSuccess <span className="text-cyan-400">AI</span>
                </span>
                <span className="text-[8px] font-bold bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30">SIH</span>
              </div>
              <p className="text-[10px] text-slate-400">Student Wellness Portal</p>
            </div>
          </div>

          {/* Role Pill */}
          <div className="px-1">
            <div className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-cyan-600/20 border border-cyan-500/40 text-cyan-300 text-xs font-bold">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>Student Portal</span>
            </div>
          </div>

          {/* Nav Items */}
          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-260px)] scrollbar-none">
            <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">My Dashboard</div>

            <SidebarItem icon={LayoutDashboard} label="Wellness Overview" active={view === "overview"} onClick={() => setView("overview")} badge={`${wellnessScore}% Score`} badgeColor="emerald" />
            <SidebarItem icon={CheckCircle2} label="Today's Tasks" active={view === "tasks"} onClick={() => setView("tasks")} badge={`${completedCount}/${tasks.length} Done`} badgeColor={completedCount === tasks.length ? "emerald" : "cyan"} />
            <SidebarItem icon={TrendingUp} label="Attendance Calculator" active={view === "attendance"} onClick={() => setView("attendance")} badge={`${currentAttendance}%`} badgeColor={currentAttendance < 75 ? "rose" : "emerald"} />
            <SidebarItem icon={Clock} label="Focus Timer (Pomodoro)" active={view === "timer"} onClick={() => setView("timer")} />
            <SidebarItem icon={BrainCircuit} label="AI Risk Insights" active={view === "insights"} onClick={() => setView("insights")} />
            <SidebarItem icon={HeartHandshake} label="Confidential Help" active={view === "help"} onClick={() => { setView("help"); setShowConfidentialHelpModal(true); }} />
            <SidebarItem icon={Languages} label="Parent Mode (Gujarati)" active={view === "parent"} onClick={() => { setView("parent"); setParentMode(true); }} />
          </div>
        </div>

        {/* Bottom: Profile + Sign Out */}
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80"
              alt="Pooja Sharma"
              className="w-8 h-8 rounded-xl object-cover border border-slate-700 flex-shrink-0"
            />
            <div className="truncate">
              <span className="text-xs font-bold text-white block truncate">Pooja Sharma</span>
              <span className="text-[10px] text-cyan-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block"></span> IT, Sem 3 (Active)
              </span>
            </div>
          </div>
          <button
            onClick={() => { if (onLogout) onLogout(); else window.location.reload(); }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition"
          >
            <LogOut className="w-4 h-4 text-rose-400" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">

        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/70 px-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>Student Academic Health &amp; Wellness Portal</span>
            </div>
            <span className="text-slate-700">•</span>
            <span className="text-xs text-slate-400 font-medium">A.Y. 2024–25</span>
          </div>
          <div className="flex items-center gap-3">
            {currentAttendance < 75 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold">
                <AlertCircle className="w-3.5 h-3.5" />
                Attendance below 75% — action needed!
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* ── STUDENT PROFILE CARD (always visible) ── */}
          <div className="glass-card p-5 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-900/20 via-slate-900/60 to-teal-900/20 flex flex-wrap items-center gap-5">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80"
              alt="Pooja Sharma"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-cyan-500 shadow-xl shadow-cyan-500/20 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-extrabold text-white font-heading">
                  {parentMode ? "વાલી પોર્ટલ — Pooja Sharma" : "Welcome back, Pooja! ✨"}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Student</span>
              </div>
              <p className="text-xs text-slate-400">Information Technology, Semester 3 &nbsp;•&nbsp; Roll: IT21-047 &nbsp;•&nbsp; EduSuccess Engineering College</p>
              <div className="flex flex-wrap gap-3 mt-3">
                {[
                  { label: "Wellness Score", value: `${wellnessScore}%`, color: wellnessScore >= 75 ? "emerald" : "rose" },
                  { label: "Attendance", value: `${currentAttendance}%`, color: currentAttendance >= 75 ? "emerald" : "rose" },
                  { label: "Tasks Done", value: `${completedCount}/${tasks.length}`, color: "cyan" },
                  { label: "AI Risk Level", value: "Moderate", color: "amber" },
                ].map(({ label, value, color }) => (
                  <div key={label} className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                    color === "rose" ? "bg-rose-500/10 border-rose-500/20 text-rose-300" :
                    color === "emerald" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" :
                    color === "amber" ? "bg-amber-500/10 border-amber-500/20 text-amber-300" :
                    "bg-cyan-500/10 border-cyan-500/20 text-cyan-300"
                  }`}>
                    <span className="font-extrabold text-white mr-1">{value}</span> {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── VIEW: WELLNESS OVERVIEW ── */}
          {view === "overview" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {/* Wellness Score Card */}
                <div className="stat-card p-5 rounded-3xl flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <Smile className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-bold text-white">Overall Wellness Score</span>
                  </div>
                  <div className="text-5xl font-extrabold text-emerald-400">{wellnessScore}<span className="text-lg text-slate-400">%</span></div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all" style={{ width: `${wellnessScore}%` }} />
                  </div>
                  <p className="text-[11px] text-slate-400">Based on attendance + task completion + engagement</p>
                </div>

                {/* AI Risk Card */}
                <div className="stat-card p-5 rounded-3xl flex flex-col gap-3 border-amber-500/30">
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-amber-400" />
                    <span className="text-sm font-bold text-white">AI Risk Assessment</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-extrabold text-amber-400">62<span className="text-lg text-slate-400">%</span></span>
                    <span className="px-2 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">Moderate Risk</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Main concern: Low attendance (68%) — attend 6 more classes to recover to 75%</p>
                </div>

                {/* Quick Actions */}
                <div className="stat-card p-5 rounded-3xl flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-cyan-400" />
                    <span className="text-sm font-bold text-white">Quick Actions</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: "View my tasks", icon: CheckCircle2, action: () => setView("tasks") },
                      { label: "Calculate attendance", icon: TrendingUp, action: () => setView("attendance") },
                      { label: "Start focus timer", icon: Clock, action: () => setView("timer") },
                      { label: "Request confidential help", icon: HeartHandshake, action: () => { setView("help"); setShowConfidentialHelpModal(true); } },
                    ].map(({ label, icon: Icon, action }) => (
                      <button key={label} onClick={action} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 font-medium transition text-left">
                        <Icon className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        {label}
                        <ArrowRight className="w-3 h-3 ml-auto text-slate-600" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Interventions */}
              <div className="glass-card p-5 rounded-3xl space-y-3 border border-indigo-500/20">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" /> Recent Mentor Interactions
                </h3>
                <div className="space-y-2">
                  {[
                    { type: "Mentor Note", date: "2024-08-28", note: "Enrolled in Math remedial sessions — showed good progress", status: "Logged" },
                    { type: "Counseling Session", date: "2024-08-20", note: "Discussed exam stress management techniques with Prof. Mehta", status: "Completed" },
                  ].map((item, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                      <div className="flex justify-between mb-1">
                        <span className="font-bold text-indigo-400">{item.type}</span>
                        <span className="text-slate-500">{item.date}</span>
                      </div>
                      <p className="text-slate-300">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── VIEW: TASKS ── */}
          {view === "tasks" && (
            <div className="space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Today's Academic Tasks
                </h2>
                <span className="text-xs text-slate-400">{completedCount}/{tasks.length} completed</span>
              </div>

              {/* Add Task */}
              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  type="text"
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  placeholder="Add a new task..."
                  className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition">Add</button>
              </form>

              {/* Task List */}
              <div className="space-y-3">
                {tasks.map(task => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`glass-card p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:border-cyan-500/40 ${task.completed ? "opacity-60" : ""}`}
                  >
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      task.completed ? "bg-emerald-500 border-emerald-500" : "border-slate-600 hover:border-cyan-400"
                    }`}>
                      {task.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${task.completed ? "line-through text-slate-500" : "text-white"}`}>{task.text}</p>
                      <span className="text-[10px] text-slate-500 font-mono">{task.subject}</span>
                    </div>
                  </div>
                ))}
              </div>

              {completedCount === tasks.length && tasks.length > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-center text-sm font-bold text-emerald-300">
                  🎉 All tasks done for today! Keep up the great work!
                </div>
              )}
            </div>
          )}

          {/* ── VIEW: ATTENDANCE CALCULATOR ── */}
          {view === "attendance" && (
            <div className="space-y-5 animate-in fade-in max-w-lg">
              <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" /> Attendance Recovery Calculator
              </h2>

              <div className="glass-card p-6 rounded-3xl space-y-5 border border-cyan-500/20">
                <div className={`text-6xl font-extrabold text-center ${currentAttendance < 75 ? "text-rose-400" : "text-emerald-400"}`}>
                  {currentAttendance}%
                  <div className="text-xs font-normal text-slate-400 mt-1">Current Attendance</div>
                </div>

                {currentAttendance < 75 && (
                  <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 text-center text-sm font-bold text-rose-300">
                    ⚠️ Below 75% — You need to attend <span className="text-white">{requiredClassesToReach} more consecutive classes</span> to reach {targetAttendance}%!
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">Current Attendance: <span className="text-white font-bold">{currentAttendance}%</span></label>
                    <input type="range" min="0" max="100" value={currentAttendance} onChange={e => setCurrentAttendance(Number(e.target.value))} className="w-full h-2 bg-slate-800 rounded-full appearance-none cursor-pointer accent-cyan-500" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">Target Attendance: <span className="text-white font-bold">{targetAttendance}%</span></label>
                    <input type="range" min="50" max="100" value={targetAttendance} onChange={e => setTargetAttendance(Number(e.target.value))} className="w-full h-2 bg-slate-800 rounded-full appearance-none cursor-pointer accent-emerald-500" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">Total Classes Held: <span className="text-white font-bold">{totalClassesHeld}</span></label>
                    <input type="range" min="10" max="120" value={totalClassesHeld} onChange={e => setTotalClassesHeld(Number(e.target.value))} className="w-full h-2 bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800 text-center text-xs">
                  <div className="p-3 rounded-xl bg-slate-900">
                    <div className="text-white font-bold text-lg">{attendedClasses}</div>
                    <div className="text-slate-400">Classes Attended</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900">
                    <div className={`font-bold text-lg ${requiredClassesToReach > 0 ? "text-rose-400" : "text-emerald-400"}`}>{requiredClassesToReach}</div>
                    <div className="text-slate-400">Classes Needed</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── VIEW: FOCUS TIMER ── */}
          {view === "timer" && (
            <div className="space-y-6 animate-in fade-in max-w-md mx-auto text-center">
              <h2 className="text-lg font-bold text-white font-heading flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-cyan-400" /> Pomodoro Focus Timer
              </h2>
              <div className="glass-card p-10 rounded-3xl border border-cyan-500/20 space-y-8">
                <div className={`text-8xl font-extrabold font-mono ${isTimerRunning ? "text-cyan-300" : "text-white"} transition-colors`}>
                  {formatTimer()}
                </div>
                <p className="text-xs text-slate-400">{isTimerRunning ? "🧠 Focus session in progress..." : "Start your 25-minute deep work session"}</p>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => setIsTimerRunning(p => !p)}
                    className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold transition shadow-lg shadow-cyan-600/30"
                  >
                    {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isTimerRunning ? "Pause" : "Start Focus"}
                  </button>
                  <button
                    onClick={() => { setTimerSeconds(1500); setIsTimerRunning(false); }}
                    className="p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-400">
                  {[{label:"Focus",mins:25},{label:"Short Break",mins:5},{label:"Long Break",mins:15}].map(({label,mins})=>(
                    <button key={label} onClick={() => { setTimerSeconds(mins * 60); setIsTimerRunning(false); }} className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 transition">
                      <div className="font-bold text-white">{mins} min</div>
                      <div>{label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── VIEW: AI INSIGHTS ── */}
          {view === "insights" && (
            <div className="space-y-5 animate-in fade-in">
              <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-400" /> AI Risk Insights &amp; Recommendations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="glass-card p-5 rounded-3xl space-y-3 border border-amber-500/20">
                  <h3 className="font-bold text-white text-sm">🎯 AI Risk Drivers (SHAP Analysis)</h3>
                  {[
                    { factor: "Attendance Rate", weight: 38, impact: "High" },
                    { factor: "Assignment Submission Rate", weight: 25, impact: "Moderate" },
                    { factor: "LMS Engagement Hours", weight: 20, impact: "Moderate" },
                    { factor: "Midterm Performance", weight: 17, impact: "Low" },
                  ].map((d, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300">{d.factor}</span>
                        <span className={`font-bold ${d.impact === "High" ? "text-rose-400" : d.impact === "Moderate" ? "text-amber-400" : "text-emerald-400"}`}>{d.weight}% impact</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${d.impact === "High" ? "bg-rose-500" : d.impact === "Moderate" ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${d.weight * 2.5}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass-card p-5 rounded-3xl space-y-3 border border-emerald-500/20">
                  <h3 className="font-bold text-white text-sm">💡 AI Recommendations for You</h3>
                  {[
                    { rec: "Attend 6 more consecutive classes this week to recover attendance to 75%+", priority: "High" },
                    { rec: "Complete overdue Data Structures assignment — faculty alerted about support", priority: "Medium" },
                    { rec: "Join the peer study group for Digital Electronics (meets Wednesdays 4 PM)", priority: "Medium" },
                    { rec: "Book a 1-on-1 session with Prof. Mehta for Math doubt clearing before midterms", priority: "Low" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs">
                      <span className={`flex-shrink-0 mt-0.5 w-2 h-2 rounded-full ${r.priority === "High" ? "bg-rose-500" : r.priority === "Medium" ? "bg-amber-500" : "bg-emerald-500"}`} />
                      <p className="text-slate-300">{r.rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── VIEW: PARENT MODE ── */}
          {view === "parent" && (
            <div className="space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                  <Languages className="w-5 h-5 text-teal-400" /> વાલી પોર્ટલ (Parent View — Gujarati)
                </h2>
                <button onClick={() => { setView("overview"); setParentMode(false); }} className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs text-slate-300 hover:bg-slate-700 transition">Exit Parent Mode</button>
              </div>
              <div className="glass-card p-6 rounded-3xl border border-teal-500/30 space-y-4">
                <p className="text-sm font-semibold text-white">નમસ્તે! Pooja Sharma ના વાલી, અહીં તમારા વિદ્યાર્થીના સ્ટેટસ સ્ક્રીન:</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {[
                    { label: "હાજરી (Attendance)", value: `${currentAttendance}%`, color: currentAttendance >= 75 ? "emerald" : "rose" },
                    { label: "AI Risk Score", value: "62% — Moderate", color: "amber" },
                    { label: "Task Completion", value: `${completedCount}/${tasks.length} done`, color: "cyan" },
                    { label: "Mentor Assigned", value: "Prof. Hiren Mehta", color: "indigo" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className={`p-3 rounded-xl border ${
                      color === "rose" ? "bg-rose-950/30 border-rose-500/20 text-rose-300" :
                      color === "emerald" ? "bg-emerald-950/30 border-emerald-500/20 text-emerald-300" :
                      color === "amber" ? "bg-amber-950/30 border-amber-500/20 text-amber-300" :
                      color === "cyan" ? "bg-cyan-950/30 border-cyan-500/20 text-cyan-300" :
                      "bg-indigo-950/30 border-indigo-500/20 text-indigo-300"
                    }`}>
                      <div className="text-[10px] text-slate-400 mb-1">{label}</div>
                      <div className="font-bold text-white text-sm">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-2xl bg-teal-950/30 border border-teal-500/20 text-xs text-teal-300 leading-relaxed">
                  <strong>EduSuccess AI નો સંદેશ:</strong> Pooja ની હાજરી 75% ની નીચે છે. અમારી AI system action plan ready કર્યો છે. Professor Mehta ની team support maate contact karaise. Please 6 more classes attend karva encourage karo.
                </div>
              </div>
            </div>
          )}

          {/* ── VIEW: HELP ── (show modal) */}
          {view === "help" && !showConfidentialHelpModal && (
            <div className="text-center p-10 animate-in fade-in">
              <HeartHandshake className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
              <h2 className="text-lg font-bold text-white mb-2">Confidential Support</h2>
              <p className="text-sm text-slate-400 mb-6">Your request is 100% private. A counselor will reach out within 24 hours.</p>
              <button onClick={() => setShowConfidentialHelpModal(true)} className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition shadow-lg shadow-emerald-600/30">
                Request Help Confidentially
              </button>
            </div>
          )}

        </main>
      </div>

      {/* CONFIDENTIAL HELP MODAL */}
      {showConfidentialHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="glass-card max-w-md w-full rounded-3xl p-6 border border-emerald-500/30 shadow-2xl">
            {helpRequestSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Help Request Submitted! 💚</h3>
                <p className="text-xs text-slate-400">A faculty mentor or wellness counselor will reach out confidentially within 24 hours. Your privacy is 100% protected.</p>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-heading">Request Confidential Support</h3>
                      <p className="text-[11px] text-slate-400">100% Private &amp; Zero-Stigma Channel</p>
                    </div>
                  </div>
                  <button onClick={() => setShowConfidentialHelpModal(false)} className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleHelpSubmit} className="space-y-4 mt-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">What kind of assistance do you need?</label>
                    <select className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500">
                      <option>Academic Remedial / Doubt Solving in Math</option>
                      <option>Mental Wellness / Exam Stress / Anxiety Counseling</option>
                      <option>Financial Emergency / Tuition Fee Deferral Aid</option>
                      <option>Hostel Accommodation &amp; Long Commute Relief</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Optional Message / Notes</label>
                    <textarea rows="3" placeholder="Share anything you'd like your mentor to know in advance..." className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition hover:scale-[1.02]">
                    Submit Confidential Request
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

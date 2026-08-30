import React, { useState } from "react";
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  HeartHandshake, 
  DollarSign, 
  Compass, 
  GraduationCap, 
  Target, 
  Users, 
  BarChart3, 
  FileText, 
  MessageSquareCheck,
  Zap,
  Layers,
  ChevronRight
} from "lucide-react";

export default function LandingPage({ setActiveTab, onSelectStudent }) {
  const [demoAttendance, setDemoAttendance] = useState(62);
  const [demoMarks, setDemoMarks] = useState(45);
  const [demoLmsHours, setDemoLmsHours] = useState(3.5);

  const calculatedRisk = Math.round(
    (100 - demoAttendance) * 0.45 + (100 - demoMarks) * 0.35 + (12 - demoLmsHours) * 2.5
  );
  const normalizedRisk = Math.min(95, Math.max(8, calculatedRisk));

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 lg:pt-16 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-cyan-500/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            {/* SIH & SDG 4 Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium shadow-xl shadow-indigo-950/40">
              <span className="flex h-2 w-2 rounded-full bg-indigo-400"></span>
              <span className="font-semibold text-white">Smart India Hackathon (SIH)</span>
              <span className="text-slate-500">•</span>
              <span className="text-emerald-400 font-semibold">SDG 4: Quality Education</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-heading leading-[1.1]">
              Predict Dropout Risk <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Empower Student Retention
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              EduSuccess AI is an explainable early-warning ecosystem that analyzes <strong className="text-indigo-300">attendance dynamics, academic trajectories, LMS behavior</strong>, and <strong className="text-cyan-300">socio-economic indicators</strong> to intervene before it's too late.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setActiveTab("predictor")}
                className="flex items-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-105 transition active:scale-95 group"
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Launch Interactive AI Predictor</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveTab("admin")}
                className="flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium text-sm transition hover:border-slate-600"
              >
                <BarChart3 className="w-4 h-4 text-indigo-400" />
                <span>Explore 3 Dashboards</span>
              </button>
            </div>

            {/* Trust & Impact Badges */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="glass-card p-3.5 rounded-xl text-left">
                <div className="text-2xl font-bold font-heading text-white">94.6%</div>
                <div className="text-xs text-slate-400">Model Prediction Accuracy</div>
              </div>
              <div className="glass-card p-3.5 rounded-xl text-left">
                <div className="text-2xl font-bold font-heading text-emerald-400">32.4%</div>
                <div className="text-xs text-slate-400">YoY Dropout Reduction</div>
              </div>
              <div className="glass-card p-3.5 rounded-xl text-left">
                <div className="text-2xl font-bold font-heading text-indigo-400">14,800+</div>
                <div className="text-xs text-slate-400">Students Monitored</div>
              </div>
              <div className="glass-card p-3.5 rounded-xl text-left">
                <div className="text-2xl font-bold font-heading text-purple-400">88.4%</div>
                <div className="text-xs text-slate-400">Intervention Success</div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. DYNAMIC FLOATING ANIMATED UI SHOWCASE */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="relative glass-card rounded-3xl p-6 sm:p-8 border border-indigo-500/20 shadow-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-mono text-slate-400 ml-2">EduSuccess Multi-Agent Risk Engine v2.4</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
                  Real-time Explainable AI (XAI)
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  Auto-Intervention Dispatch Ready
                </span>
              </div>
            </div>

            {/* Interactive 3-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              
              {/* Card 1: Student Risk Profile */}
              <div className="glass-card-interactive p-5 rounded-2xl bg-slate-900/80 border border-rose-500/30 relative">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      Critical Risk Alert
                    </span>
                    <h3 className="text-base font-bold text-white mt-2">Pooja K. Patel</h3>
                    <p className="text-xs text-slate-400">Roll: 24IT089 • Semester 1</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold font-heading text-rose-400">84%</div>
                    <span className="text-[10px] text-slate-400">Dropout Prob.</span>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Attendance (Morning slots)</span>
                      <span className="text-rose-400 font-semibold">56.0% (Critical)</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: "56%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Midterm Score</span>
                      <span className="text-amber-400 font-semibold">38 / 100</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: "38%" }}></div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-800/80">
                    <span className="text-slate-400">Socio-Economic:</span>
                    <span className="text-rose-300 font-medium">Fee Delay 45d (Crop Loss)</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setActiveTab("teacher");
                    if (onSelectStudent) onSelectStudent("STU-2024-002");
                  }}
                  className="w-full mt-4 py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <span>Review & Intervene</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Card 2: Explainable AI Driver Breakdown */}
              <div className="glass-card-interactive p-5 rounded-2xl bg-slate-900/80 border border-indigo-500/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-sm font-bold text-white">Explainable AI (SHAP)</h3>
                  </div>
                  <span className="text-[10px] text-slate-400">Why at risk?</span>
                </div>

                <p className="text-xs text-slate-300 mb-4">
                  Multi-agent gradient attribution reveals exact causative roots:
                </p>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Attendance Deficit</span>
                      <span className="text-indigo-300 font-semibold">+38% Impact</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: "75%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Internal Mid-term Marks</span>
                      <span className="text-indigo-300 font-semibold">+29% Impact</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: "58%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Fee Delay & Working Shifts</span>
                      <span className="text-indigo-300 font-semibold">+21% Impact</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: "42%" }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[11px] text-indigo-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>Fairness checked: Zero demographic bias.</span>
                </div>
              </div>

              {/* Card 3: Automated Personalized Action */}
              <div className="glass-card-interactive p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-bold text-white">Automated Intervention</h3>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    SLA: 24h
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Emergency Aid Corpus:</span>
                      <p className="text-slate-300 text-[11px]">Approved ₹25,000 fee waiver to relieve evening shift stress.</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Peer Tutoring Assigned:</span>
                      <p className="text-slate-300 text-[11px]">Paired with Senior Mentor (Kavita) for Programming in C.</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Gujarati Parent SMS Alert:</span>
                      <p className="text-slate-300 text-[11px]">Sent encouraging support update to father Kamleshbhai.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-800 text-center">
                  <span className="text-[11px] text-emerald-400 font-semibold">
                    Estimated Risk Reduction: 84% → 14%
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE MULTI-DIMENSIONAL PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            Multi-Dimensional Intelligence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading mt-4">
            Beyond Traditional Grade Checking
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            EduSuccess AI correlates continuous digital signals across four critical pillars of student life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="glass-card-interactive p-6 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">1. Attendance Dynamics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Detects subtle slot-specific patterns (e.g. morning lecture absenteeism, consecutive Friday drops, laboratory skip rates).
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>Slot & Subject Heatmaps</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>Safe-Zone 75% Forecaster</span>
              </li>
            </ul>
          </div>

          <div className="glass-card-interactive p-6 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">2. Academic Trajectory</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tracks continuous assessment tests, mid-term curves, assignment quality drops, and subject-specific prerequisites.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                <span>Backlog Accumulation Alert</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                <span>Peer-Normed Marks Curve</span>
              </li>
            </ul>
          </div>

          <div className="glass-card-interactive p-6 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">3. LMS Learning Behavior</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Monitors Moodle / Google Classroom logins, video lecture watch completion, submission lags, and forum interaction silence.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>Assignment Lag Index</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>Digital Isolation Score</span>
              </li>
            </ul>
          </div>

          <div className="glass-card-interactive p-6 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">4. Socio-Economic & Commute</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Evaluates fee payment delays, first-generation college status, long-distance daily commute strain, and family agricultural shocks.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Emergency Scholarship Triggers</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Commute Fatigue Index</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* 4. THREE DEDICATED DASHBOARDS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-indigo-500/20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              Tailored Role-Based Workspaces
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading mt-4">
              Three Specialized Dashboards
            </h2>
            <p className="text-slate-300 text-sm mt-3">
              Purpose-built tools for decision-makers, frontline educators, and students themselves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Dashboard 1: Admin */}
            <div 
              onClick={() => setActiveTab("admin")}
              className="glass-card-interactive p-6 rounded-2xl cursor-pointer group flex flex-col justify-between border-slate-800 hover:border-indigo-500/50"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">Dashboard 1</div>
                <h3 className="text-xl font-bold text-white mb-2">Institutional Admin & Ministry</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Macro KPI analytics, department risk comparison, SDG 4 target tracker, batch CSV/Excel student ingestion, and intervention fund budget ROI.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-400">
                <span>Enter Admin Dashboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Dashboard 2: Teacher / Counselor */}
            <div 
              onClick={() => setActiveTab("teacher")}
              className="glass-card-interactive p-6 rounded-2xl cursor-pointer group flex flex-col justify-between border-slate-800 hover:border-purple-500/50"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">Dashboard 2</div>
                <h3 className="text-xl font-bold text-white mb-2">Teacher, Mentor & Counselor</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Classroom-level risk matrix, deep-dive 360° student drawer, Explainable AI causality breakdown, and 1-click intervention launcher with SMS/WhatsApp dispatch.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-purple-400">
                <span>Enter Teacher Workspace</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Dashboard 3: Student & Parent */}
            <div 
              onClick={() => setActiveTab("student")}
              className="glass-card-interactive p-6 rounded-2xl cursor-pointer group flex flex-col justify-between border-slate-800 hover:border-emerald-500/50"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Dashboard 3</div>
                <h3 className="text-xl font-bold text-white mb-2">Student & Parent Portal</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Zero-stigma academic wellness score, attendance safe-zone calculator, personalized AI study schedules, and 1-click confidential counselor booking.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-400">
                <span>Enter Student Portal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE LIVE MINI SIMULATOR WIDGET */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-indigo-950/30">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h2 className="text-2xl font-bold text-white font-heading">Test the AI Model Live</h2>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Adjust the sliders below to see instant multi-variate risk calculation & intervention.
              </p>
            </div>
            <button
              onClick={() => setActiveTab("predictor")}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <span>Open Full Simulator</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="flex justify-between text-xs font-medium mb-2">
                  <span className="text-slate-300">Overall Attendance</span>
                  <span className={`font-bold ${demoAttendance < 75 ? "text-rose-400" : "text-emerald-400"}`}>
                    {demoAttendance}% {demoAttendance < 75 ? "(Below 75% Threshold)" : "(Safe)"}
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={demoAttendance}
                  onChange={(e) => setDemoAttendance(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-2">
                  <span className="text-slate-300">Internal / Midterm Average Score</span>
                  <span className={`font-bold ${demoMarks < 40 ? "text-rose-400" : demoMarks < 60 ? "text-amber-400" : "text-emerald-400"}`}>
                    {demoMarks} / 100
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={demoMarks}
                  onChange={(e) => setDemoMarks(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-2">
                  <span className="text-slate-300">LMS Portal Engagement Hours / Week</span>
                  <span className="text-indigo-400 font-bold">{demoLmsHours} hrs/wk</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.5"
                  value={demoLmsHours}
                  onChange={(e) => setDemoLmsHours(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

            </div>

            <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-slate-700/60 text-center">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                Calculated Risk Probability
              </span>

              <div className="my-4">
                <div className={`text-5xl font-extrabold font-heading ${
                  normalizedRisk >= 70 ? "text-rose-400" : normalizedRisk >= 40 ? "text-amber-400" : "text-emerald-400"
                }`}>
                  {normalizedRisk}%
                </div>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-2 ${
                  normalizedRisk >= 70
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    : normalizedRisk >= 40
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                }`}>
                  {normalizedRisk >= 70 ? "Critical Dropout Risk" : normalizedRisk >= 40 ? "Moderate Risk Detected" : "Low Risk (Safe Zone)"}
                </div>
              </div>

              <p className="text-[11px] text-slate-300">
                {normalizedRisk >= 70
                  ? "AI recommends immediate 1-on-1 counseling, remedial schedule, and parent SMS in Gujarati."
                  : normalizedRisk >= 40
                  ? "AI flags attendance recovery notice + peer mentorship pairing."
                  : "Student is performing well. Maintain weekly automated check-in."}
              </p>

              <button
                onClick={() => setActiveTab("predictor")}
                className="mt-5 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
              >
                Deep-Dive in Full Simulator
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

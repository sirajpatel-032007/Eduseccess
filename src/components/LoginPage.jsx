import React, { useState } from "react";
import { 
  GraduationCap, 
  Building2, 
  Users, 
  UserCheck, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Lock, 
  Mail, 
  KeyRound, 
  CheckCircle2, 
  Target,
  Zap,
  Globe2
} from "lucide-react";
import confetti from "canvas-confetti";

export default function LoginPage({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState("admin");
  const [email, setEmail] = useState("admin.leadership@inst.edu.in");
  const [password, setPassword] = useState("••••••••••••");
  const [isLoading, setIsLoading] = useState(false);

  const roleConfigs = {
    admin: {
      roleTitle: "Institutional Admin / Ministry",
      defaultEmail: "admin.leadership@inst.edu.in",
      icon: Building2,
      color: "indigo",
      badge: "Macro Analytics & Governance",
      description: "Access campus-wide retention rates, department risk distribution, batch CSV ingestion, and budget ROI.",
      userName: "Dr. Rajeshwar Patel (Director of Academics)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    teacher: {
      roleTitle: "Teacher / Faculty Mentor / Counselor",
      defaultEmail: "prof.mehta@inst.edu.in",
      icon: Users,
      color: "purple",
      badge: "Student Matrix & XAI Interventions",
      description: "Classroom risk tracking, Explainable AI causality breakdown, attendance heatmaps, and 1-click WhatsApp/SMS alert dispatch.",
      userName: "Prof. Hiren Mehta (Head Mentor - IT & CS)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    student: {
      roleTitle: "Student / Parent Portal",
      defaultEmail: "pooja.patel@inst.edu.in",
      icon: UserCheck,
      color: "emerald",
      badge: "Vitality Score & Safe-Zone Forecaster",
      description: "Academic wellness score, 75% attendance recovery calculator, personalized AI study schedules, and confidential counselor booking.",
      userName: "Pooja K. Patel (Roll: 24IT089)",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
    }
  };

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setEmail(roleConfigs[role].defaultEmail);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
      onLogin({
        role: selectedRole,
        email: email,
        name: roleConfigs[selectedRole].userName,
        avatar: roleConfigs[selectedRole].avatar,
        title: roleConfigs[selectedRole].roleTitle
      });
    }, 700);
  };

  const handleQuickDemoLogin = (role) => {
    handleRoleChange(role);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 }
      });
      onLogin({
        role: role,
        email: roleConfigs[role].defaultEmail,
        name: roleConfigs[role].userName,
        avatar: roleConfigs[role].avatar,
        title: roleConfigs[role].roleTitle
      });
    }, 400);
  };

  const CurrentRoleIcon = roleConfigs[selectedRole].icon;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      
      {/* Glow background circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-cyan-500/15 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Top Header / Branding Bar */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-heading bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                EduSuccess <span className="text-indigo-400">AI</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full">
                SIH 2024
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              AI-Powered Student Dropout Risk Prediction & Intervention System
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Target className="w-3.5 h-3.5" />
          <span>UN SDG 4: Quality Education</span>
        </div>
      </header>

      {/* Main Login Card Container */}
      <main className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-indigo-500/30 shadow-2xl bg-slate-900/80 backdrop-blur-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Side: Role Selector & Feature Highlights (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                  Role-Based Secure Gateway
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-3">
                  Select Your Dashboard to Login
                </h1>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Choose your role below to explore specialized AI retention analytics, Explainable AI (XAI) student health profiles, and closed-loop interventions.
                </p>
              </div>

              {/* 3 Role Selection Cards */}
              <div className="space-y-3">
                
                {/* 1. Admin Role */}
                <div
                  onClick={() => handleRoleChange("admin")}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    selectedRole === "admin"
                      ? "bg-indigo-950/40 border-indigo-500 shadow-lg shadow-indigo-950/50 scale-[1.02]"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400 mt-0.5">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-white">1. Admin & Ministry Dashboard</h3>
                      <span className="text-[10px] px-2 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">Leadership</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Macro retention stats, batch CSV ingestion & budget ROI.</p>
                  </div>
                </div>

                {/* 2. Teacher Role */}
                <div
                  onClick={() => handleRoleChange("teacher")}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    selectedRole === "teacher"
                      ? "bg-purple-950/40 border-purple-500 shadow-lg shadow-purple-950/50 scale-[1.02]"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 mt-0.5">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-white">2. Teacher & Mentor Workspace</h3>
                      <span className="text-[10px] px-2 py-0.2 rounded-full bg-purple-500/20 text-purple-300 font-semibold">Faculty</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Student risk matrix, Explainable AI causality & 1-click alerts.</p>
                  </div>
                </div>

                {/* 3. Student Role */}
                <div
                  onClick={() => handleRoleChange("student")}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    selectedRole === "student"
                      ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-950/50 scale-[1.02]"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 mt-0.5">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-white">3. Student & Parent Portal</h3>
                      <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">Student</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Academic vitality score, 75% safe-zone forecaster & habits.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Side: Login Form & Instant 1-Click Demo Launcher (6 cols) */}
            <div className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-950/90 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-${roleConfigs[selectedRole].color}-500/20 text-${roleConfigs[selectedRole].color}-400`}>
                    <CurrentRoleIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">{roleConfigs[selectedRole].roleTitle}</h2>
                    <span className="text-[11px] text-slate-400">Institutional SSO Authentication</span>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Institutional Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded bg-slate-900 border-slate-800 text-indigo-600" />
                    <span>Remember credentials</span>
                  </label>
                  <span className="text-indigo-400 hover:underline cursor-pointer">SSO Help?</span>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold shadow-xl shadow-indigo-600/30 transition flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95"
                >
                  {isLoading ? (
                    <span>Authenticating User Profile...</span>
                  ) : (
                    <>
                      <span>Enter {roleConfigs[selectedRole].roleTitle.split(" ")[0]} Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* 1-Click Instant Evaluator Demo Access */}
              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block text-center mb-2.5">
                  ⚡ 1-Click Instant Demo Login:
                </span>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <button
                    onClick={() => handleQuickDemoLogin("admin")}
                    className="py-2 px-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-[11px] font-semibold transition"
                  >
                    🏛️ Admin
                  </button>
                  <button
                    onClick={() => handleQuickDemoLogin("teacher")}
                    className="py-2 px-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 text-[11px] font-semibold transition"
                  >
                    👨‍🏫 Teacher
                  </button>
                  <button
                    onClick={() => handleQuickDemoLogin("student")}
                    className="py-2 px-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold transition"
                  >
                    🎓 Student
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>

      {/* Footer bar */}
      <footer className="relative z-10 text-center py-6 text-[11px] text-slate-500 border-t border-slate-900">
        EduSuccess AI • Smart India Hackathon (SIH 2024) • UN Sustainable Development Goal 4 (Quality Education)
      </footer>

    </div>
  );
}

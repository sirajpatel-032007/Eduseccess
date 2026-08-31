import React, { useState } from "react";
import { 
  Sparkles, 
  RotateCcw, 
  Download, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  BookOpen, 
  DollarSign, 
  HeartHandshake, 
  Send,
  Layers,
  ArrowRight,
  TrendingDown
} from "lucide-react";
import { calculateDropoutRisk } from "../utils/aiEngine";
import confetti from "canvas-confetti";
import { fetchHealth } from "../utils/api";

export default function LivePredictor({ onTriggerIntervention }) {
  const [backendStatus, setBackendStatus] = useState("checking"); // checking | connected | offline
  const [backendInfo, setBackendInfo] = useState(null);

  React.useEffect(() => {
    async function checkApi() {
      const health = await fetchHealth();
      if (health) {
        setBackendStatus("connected");
        setBackendInfo(health);
      } else {
        setBackendStatus("offline");
      }
    }
    checkApi();
  }, []);
  // Input parameters state
  const [attendance, setAttendance] = useState(58);
  const [midtermScore, setMidtermScore] = useState(38);
  const [lmsHours, setLmsHours] = useState(3.0);
  const [assignmentRate, setAssignmentRate] = useState(45);
  const [feeDelayDays, setFeeDelayDays] = useState(35);
  const [commuteKm, setCommuteKm] = useState(25);
  const [familyIncomeTier, setFamilyIncomeTier] = useState("Low");
  const [backlogs, setBacklogs] = useState(2);
  const [stressLevel, setStressLevel] = useState(4);

  // Compute live prediction
  const result = calculateDropoutRisk({
    attendance,
    midtermScore,
    lmsHours,
    assignmentRate,
    feeDelayDays,
    commuteKm,
    familyIncomeTier,
    backlogs,
    stressLevel
  });

  const handleReset = () => {
    setAttendance(78);
    setMidtermScore(72);
    setLmsHours(8.5);
    setAssignmentRate(85);
    setFeeDelayDays(0);
    setCommuteKm(8);
    setFamilyIncomeTier("Middle");
    setBacklogs(0);
    setStressLevel(2);
  };

  const handleGenerateReport = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.7 }
    });
    window.print();
  };

  const isCritical = result.category === "Critical";
  const isHigh = result.category === "High";
  const isModerate = result.category === "Moderate";

  return (
    <div className="space-y-10 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-3 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Interactive AI Risk Simulator • Explainable AI (XAI)</span>
            </div>
            <span>•</span>
            {backendStatus === "checking" && (
              <span className="text-slate-400 font-medium lowercase tracking-normal flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-pulse"></span> checking backend...
              </span>
            )}
            {backendStatus === "connected" && (
              <span className="text-emerald-400 font-medium lowercase tracking-normal flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> connected to server ({backendInfo?.ai_model || "active"} model)
              </span>
            )}
            {backendStatus === "offline" && (
              <span className="text-amber-500 font-medium lowercase tracking-normal flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> local model sandbox (offline)
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
            Real-Time Student Dropout Prediction Engine
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Simulate multi-variate student parameters, inspect algorithmic causality, and generate automated interventions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-300 text-xs font-medium transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>

          <button
            onClick={handleGenerateReport}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition"
          >
            <Download className="w-4 h-4" />
            <span>Print Retention Audit</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: Multi-Variate Input Control Center (7 cols) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <h2 className="text-base font-bold text-white font-heading flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Multi-Dimensional Student Input Signals</span>
            </h2>
            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              Live Gradient Input
            </span>
          </div>

          <div className="space-y-5">
            
            {/* 1. Attendance Rate */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-300">1. Overall Attendance Rate (%)</span>
                <span className={`font-bold ${attendance < 75 ? "text-rose-400" : "text-emerald-400"}`}>
                  {attendance}% {attendance < 75 ? "⚠️ Below Cutoff" : "✓ Safe"}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={attendance}
                onChange={(e) => setAttendance(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>10% (Severe Absence)</span>
                <span className="text-amber-400 font-semibold">75% (Mandatory)</span>
                <span>100% (Full Attendance)</span>
              </div>
            </div>

            {/* 2. Midterm Exam Score */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-300">2. Internal & Midterm Score Avg (0-100)</span>
                <span className={`font-bold ${midtermScore < 40 ? "text-rose-400" : midtermScore < 60 ? "text-amber-400" : "text-emerald-400"}`}>
                  {midtermScore} / 100
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={midtermScore}
                onChange={(e) => setMidtermScore(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* 3. Number of Backlogs */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-300">3. Accumulated Backlogs / Arrears</span>
                <span className={`font-bold ${backlogs > 1 ? "text-rose-400" : backlogs === 1 ? "text-amber-400" : "text-emerald-400"}`}>
                  {backlogs} Subjects
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {[0, 1, 2, 3, 4, 5].map((b) => (
                  <button
                    key={b}
                    onClick={() => setBacklogs(b)}
                    className={`py-2 rounded-xl text-xs font-bold transition ${
                      backlogs === b 
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30" 
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    }`}
                  >
                    {b} {b === 5 ? "+" : ""}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. LMS Hours & Submission Rate */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">4. LMS Hours / Week</span>
                  <span className="text-purple-300 font-bold">{lmsHours} hrs</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="15"
                  step="0.5"
                  value={lmsHours}
                  onChange={(e) => setLmsHours(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">5. Assignment Submissions</span>
                  <span className="text-purple-300 font-bold">{assignmentRate}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={assignmentRate}
                  onChange={(e) => setAssignmentRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>
            </div>

            {/* 5. Socio-Economic: Income Tier & Fee Payment Delay */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">6. Family Annual Income Tier</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {["Low", "Middle", "High"].map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setFamilyIncomeTier(tier)}
                      className={`py-2 rounded-xl text-xs font-semibold transition ${
                        familyIncomeTier === tier 
                          ? "bg-cyan-600 text-white" 
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">7. Fee Payment Delay</span>
                  <span className={`font-bold ${feeDelayDays > 30 ? "text-rose-400" : "text-slate-300"}`}>
                    {feeDelayDays} Days
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={feeDelayDays}
                  onChange={(e) => setFeeDelayDays(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
            </div>

            {/* 6. Commute Distance & Mental Stress Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">8. Daily Commute Distance</span>
                  <span className="text-slate-300 font-bold">{commuteKm} km</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="60"
                  value={commuteKm}
                  onChange={(e) => setCommuteKm(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">9. Self-Reported Stress (1-5)</span>
                  <span className="text-amber-400 font-bold">Level {stressLevel} / 5</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={stressLevel}
                  onChange={(e) => setStressLevel(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT: Real-time AI Output, Explainability & Action Plan (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Risk Output Card */}
          <div className={`glass-card p-6 sm:p-8 rounded-3xl border text-center relative overflow-hidden transition-all duration-300 ${
            isCritical
              ? "border-rose-500/40 bg-gradient-to-b from-slate-900/90 to-rose-950/30"
              : isHigh
              ? "border-orange-500/40 bg-gradient-to-b from-slate-900/90 to-orange-950/20"
              : isModerate
              ? "border-amber-500/40 bg-gradient-to-b from-slate-900/90 to-amber-950/20"
              : "border-emerald-500/40 bg-gradient-to-b from-slate-900/90 to-emerald-950/20"
          }`}>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block">
              AI Dropout Probability Output
            </span>

            {/* Circular Gauge Representation */}
            <div className="my-5 relative flex items-center justify-center">
              <div className="relative">
                <div className={`text-6xl font-extrabold font-heading ${
                  isCritical ? "text-rose-400" : isHigh ? "text-orange-400" : isModerate ? "text-amber-400" : "text-emerald-400"
                }`}>
                  {result.riskProbability}%
                </div>
                <div className="text-[11px] text-slate-400 font-mono mt-1">Confidence: {result.confidenceScore}%</div>
              </div>
            </div>

            <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider ${
              isCritical
                ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse"
                : isHigh
                ? "bg-orange-500/20 text-orange-300 border border-orange-500/40"
                : isModerate
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
            }`}>
              {result.category} Dropout Risk Tier
            </div>
          </div>

          {/* Explainable AI (XAI) Feature Importance */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">Explainable AI (SHAP Weights)</h3>
              </div>
              <span className="text-[10px] text-slate-400">Algorithmic Attribution</span>
            </div>

            <div className="space-y-3">
              {result.featureDrivers.map((driver, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">{driver.factor}</span>
                    <span className="text-indigo-400 font-bold">{driver.impactPercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        driver.riskLevel === "Critical" ? "bg-rose-500" : driver.riskLevel === "High" ? "bg-orange-500" : "bg-indigo-500"
                      }`}
                      style={{ width: `${driver.impactPercent}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] text-slate-500 mt-0.5 block">{driver.metric}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Automated AI Intervention Plan */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 pb-2 border-b border-slate-800">
              <HeartHandshake className="w-4 h-4" />
              <h3 className="text-sm font-bold text-white">Recommended Action Plan</h3>
            </div>

            <div className="space-y-2.5">
              {result.actionPlan.map((action, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{action.category}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.2 rounded-full ${
                      action.priority === "Urgent" ? "bg-rose-500/20 text-rose-300" : "bg-indigo-500/20 text-indigo-300"
                    }`}>
                      {action.priority}
                    </span>
                  </div>
                  <p className="text-slate-300 text-[11px]">{action.action}</p>
                  <span className="text-[10px] text-slate-500 block">Channel: {action.dispatch}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onTriggerIntervention({
                student: { name: "Simulated Student", rollNo: "SIM-2024-TEST", overallRisk: result.category, riskScore: result.riskProbability },
                template: { title: "Custom AI Generated Action Protocol", description: result.actionPlan[0]?.action || "Direct Intervention" }
              })}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Dispatch Intervention Protocol</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

import React from "react";
import { Target, Award, TrendingUp, Users, HeartHandshake, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { SDG4_METRICS } from "../data/mockData";

export default function SDGImpact({ setActiveTab }) {
  return (
    <div className="space-y-10 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Target className="w-4 h-4" />
            <span>United Nations Sustainable Development Goals</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
            SDG 4: Quality Education Impact & Equity Hub
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Ensuring inclusive and equitable quality education and promoting lifelong learning opportunities for all.
          </p>
        </div>
      </div>

      {/* Hero SDG 4 Card */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-emerald-500/30 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-emerald-950/30">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
            <span>Global Goal 4 Impact Indicator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
            Zero Dropouts Through AI-Enabled Equity
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            By shifting from reactive punishment (e.g. debarment notices, semester failure) to proactive empathy (emergency micro-scholarships, bilingual remedial tutorials, mental health support), EduSuccess AI actively advances UN SDG Targets 4.1, 4.5, and 4.c.
          </p>
        </div>
      </div>

      {/* Target Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Target 4.1 */}
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              {SDG4_METRICS.target4_1.status}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white">{SDG4_METRICS.target4_1.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{SDG4_METRICS.target4_1.description}</p>
          <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400">Current Retention:</span>
            <span className="font-extrabold text-white text-base">{SDG4_METRICS.target4_1.current}</span>
          </div>
        </div>

        {/* Target 4.5 */}
        <div className="glass-card p-6 rounded-3xl border border-indigo-500/20 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
              {SDG4_METRICS.target4_5.status}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white">{SDG4_METRICS.target4_5.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{SDG4_METRICS.target4_5.description}</p>
          <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400">Parity Index:</span>
            <span className="font-extrabold text-white text-base">{SDG4_METRICS.target4_5.current}</span>
          </div>
        </div>

        {/* Target 4.c */}
        <div className="glass-card p-6 rounded-3xl border border-purple-500/20 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
              {SDG4_METRICS.target4_c.status}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white">{SDG4_METRICS.target4_c.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{SDG4_METRICS.target4_c.description}</p>
          <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400">Counselor Ratio:</span>
            <span className="font-extrabold text-white text-base">{SDG4_METRICS.target4_c.current}</span>
          </div>
        </div>

      </div>

    </div>
  );
}

import React, { useState } from "react";
import { 
  Globe2, 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  HeartHandshake, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Clock, 
  BookOpen, 
  DollarSign, 
  GraduationCap,
  ShieldCheck
} from "lucide-react";
import { REAL_WORLD_SCENARIOS } from "../data/mockData";

export default function RealWorldScenarios({ setActiveTab, onSelectStudent }) {
  const [selectedScenario, setSelectedScenario] = useState(REAL_WORLD_SCENARIOS[0]);

  return (
    <div className="space-y-10 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Globe2 className="w-4 h-4" />
            <span>Field Validation • Real-World Contexts & Case Studies</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
            Real-World Student Dropout Scenarios
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Detailed case studies from Indian technical & higher education institutions showing AI early detection and intervention resolution.
          </p>
        </div>
      </div>

      {/* Scenario Selector Pills */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REAL_WORLD_SCENARIOS.map((sc) => {
          const isSelected = selectedScenario.id === sc.id;
          return (
            <div
              key={sc.id}
              onClick={() => setSelectedScenario(sc)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                isSelected
                  ? "glass-card border-indigo-500 bg-indigo-950/40 shadow-xl shadow-indigo-950/50"
                  : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold text-indigo-400">{sc.branch}</span>
                <span className="text-xs font-bold text-emerald-400">
                  {sc.riskBefore}% → {sc.riskAfter}% Risk
                </span>
              </div>
              <h3 className="text-sm font-bold text-white mt-2">{sc.studentName}</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{sc.title}</p>
            </div>
          );
        })}
      </div>

      {/* Selected Scenario Deep-Dive Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-indigo-500/20 space-y-8">
        
        {/* Scenario Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Case Study Breakdown</span>
            <h2 className="text-2xl font-extrabold text-white font-heading mt-1">{selectedScenario.title}</h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                <span>{selectedScenario.studentName} ({selectedScenario.branch})</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{selectedScenario.origin}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-center">
              <span className="text-[10px] text-rose-300 font-bold block uppercase">Initial Risk</span>
              <span className="text-2xl font-extrabold text-rose-400 font-heading">{selectedScenario.riskBefore}%</span>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500" />
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <span className="text-[10px] text-emerald-300 font-bold block uppercase">Post-Intervention</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-heading">{selectedScenario.riskAfter}%</span>
            </div>
          </div>
        </div>

        {/* 4-Step Narrative Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Step 1: Background */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Step 1: Background</span>
            <h4 className="text-sm font-bold text-white">Student Context</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedScenario.background}</p>
          </div>

          {/* Step 2: Risk Trigger */}
          <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">Step 2: Risk Trigger</span>
            <h4 className="text-sm font-bold text-white">The Dilemma</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedScenario.riskTrigger}</p>
          </div>

          {/* Step 3: AI Detection & Intervention */}
          <div className="p-5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Step 3: AI Detection</span>
            <h4 className="text-sm font-bold text-white">Autonomous Alert</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedScenario.aiDetection}</p>
          </div>

          {/* Step 4: Outcome */}
          <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Step 4: Resolution</span>
            <h4 className="text-sm font-bold text-white">Retention Success</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedScenario.outcome}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

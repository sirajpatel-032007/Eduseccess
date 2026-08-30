import React from "react";
import { GraduationCap, Heart, Target, ShieldCheck, Globe } from "lucide-react";

export default function Footer({ setActiveTab }) {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 text-slate-400 text-xs mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white font-bold">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-base font-bold text-white font-heading">
                EduSuccess <span className="text-indigo-400">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              AI-Powered Academic Dropout Prediction & Intervention Platform. Aligned with Smart India Hackathon (SIH 2024) Problem Statement and UN Sustainable Development Goal 4 (Quality Education).
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero Demographic Bias • Explainable AI (XAI) Verified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Dashboards</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab("admin")} className="hover:text-indigo-400 transition">
                  1. Admin / Ministry Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("teacher")} className="hover:text-indigo-400 transition">
                  2. Teacher & Mentor Workspace
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("student")} className="hover:text-indigo-400 transition">
                  3. Student & Parent Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("predictor")} className="hover:text-indigo-400 transition">
                  Interactive AI Simulator
                </button>
              </li>
            </ul>
          </div>

          {/* SDG 4 Info */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">SDG 4 Alignment</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Target 4.1: Quality Completion</li>
              <li>Target 4.5: Gender & Rural Equity</li>
              <li>Target 4.c: Qualified Mentorship</li>
              <li className="pt-1">
                <button onClick={() => setActiveTab("sdg4")} className="text-emerald-400 hover:underline">
                  View SDG 4 Impact Hub →
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>© 2024-2026 EduSuccess AI Team. Built for Smart India Hackathon (SIH).</div>
          <div className="flex items-center gap-1">
            <span>Powered by Explainable Multi-Agent AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

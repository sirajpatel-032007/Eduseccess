import React from "react";
import { Clock, BookOpen, Activity, AlertTriangle, CheckCircle2, Layers } from "lucide-react";
import { BRANCH_STATS } from "../data/mockData";

export default function TelemetryView() {
  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="pt-4 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <Clock className="w-4 h-4" />
          <span>Continuous Signals • Attendance & Academic Telemetry</span>
        </div>
        <h1 className="text-2xl font-bold text-white font-heading mt-1">
          Slot-Wise Attendance & LMS Learning Behavior
        </h1>
      </div>

      {/* Heatmap & LMS Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span>Weekly Time-Slot Absence Heatmap</span>
          </h3>
          <p className="text-xs text-slate-400">Absence concentration by day and period across campus.</p>
          
          <div className="grid grid-cols-5 gap-3 text-center text-xs">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
              <div key={day} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="font-bold text-slate-300">{day}</span>
                <div className={`p-2 rounded-xl text-xs font-extrabold ${i === 0 ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"}`}>
                  {i === 0 ? "34% Drop (Slot 1)" : "88% Safe"}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span>LMS Submission Lag Index</span>
          </h3>
          <p className="text-xs text-slate-400">Average assignment turnaround delay across engineering branches.</p>
          
          <div className="space-y-3">
            {BRANCH_STATS.map((b) => (
              <div key={b.name} className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-slate-900">
                <span className="text-slate-300">{b.name}</span>
                <span className="font-bold text-indigo-400">{b.retentionRate}% On-Time</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

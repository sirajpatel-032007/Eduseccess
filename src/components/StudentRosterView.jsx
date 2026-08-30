import React, { useState } from "react";
import { 
  Layers, 
  Search, 
  Filter, 
  Download, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  HeartHandshake, 
  Eye, 
  ArrowUpDown,
  FileSpreadsheet
} from "lucide-react";
import { MOCK_STUDENTS, INTERVENTION_TEMPLATES } from "../data/mockData";

export default function StudentRosterView({ onSelectStudent, onTriggerIntervention }) {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [search, setSearch] = useState("");
  const [filterRisk, setFilterRisk] = useState("All");

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
                          s.branch.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = filterRisk === "All" || s.overallRisk === filterRisk;
    return matchesSearch && matchesRisk;
  });

  return (
    <div className="space-y-6 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Student Master Roster & Risk Telemetry</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-heading mt-1">
            Enrolled Students Risk Matrix ({filtered.length} Records)
          </h1>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs font-semibold transition"
        >
          <Download className="w-4 h-4 text-indigo-400" />
          <span>Export Roster CSV</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search roster by student name, roll number, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {["All", "Critical", "High", "Moderate", "Low"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterRisk(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                filterRisk === lvl
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Student</th>
                <th className="p-4">Roll No & Branch</th>
                <th className="p-4">Risk Probability</th>
                <th className="p-4">Attendance</th>
                <th className="p-4">Midterm CGPA</th>
                <th className="p-4">Top AI Driver</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-4 flex items-center gap-3">
                    <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-xl object-cover border border-slate-700" />
                    <div>
                      <span className="font-bold text-white block">{s.name}</span>
                      <span className="text-[11px] text-slate-500">{s.email}</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono">{s.rollNo} • {s.branch}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      s.overallRisk === "Critical" ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" : "bg-emerald-500/20 text-emerald-300"
                    }`}>
                      {s.overallRisk} ({s.riskScore}%)
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">{s.attendance}%</td>
                  <td className="p-4 font-bold text-white">{s.cgpa} / 10</td>
                  <td className="p-4 text-[11px] text-slate-400">{s.topRiskDrivers[0]?.factor || "None"}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => onSelectStudent(s.id)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-[11px] font-semibold transition mr-2"
                    >
                      360° Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

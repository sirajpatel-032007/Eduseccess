import React, { useState } from "react";
import { HeartHandshake, CheckCircle2, Send, X, Sparkles, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

export default function InterventionModal({ data, onClose, onComplete }) {
  if (!data) return null;
  const { student, template } = data;

  const [notes, setNotes] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState(student.preferredLanguage || "Gujarati");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        if (onComplete) onComplete({ student, template, notes, selectedLanguage });
        onClose();
      }, 2000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-indigo-500/40 shadow-2xl relative">
        
        {isSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-white font-heading">Intervention Dispatched!</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto">
              Automated notifications sent in <strong>{selectedLanguage}</strong> to student & parents. Mentor task logged with 24-hr SLA.
            </p>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-heading">Dispatch AI Intervention</h3>
                  <p className="text-[11px] text-slate-400">For {student.name} ({student.rollNo})</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <form onSubmit={handleSubmit} className="space-y-4 mt-5">
              
              <div className="p-3 rounded-2xl bg-indigo-950/30 border border-indigo-500/20">
                <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">Protocol:</span>
                <h4 className="text-xs font-bold text-white mt-0.5">{template.title}</h4>
                <p className="text-[11px] text-slate-300 mt-1">{template.description}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Notification Language for Parent WhatsApp / SMS:
                </label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {["Gujarati", "Hindi", "English"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`py-2 rounded-xl text-xs font-semibold transition ${
                        selectedLanguage === lang 
                          ? "bg-indigo-600 text-white" 
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Additional Faculty / Counselor Remarks:
                </label>
                <textarea
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Student agreed to join Tuesday remedial class; financial aid papers under review."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Processing Multi-Channel Dispatch...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirm & Launch Intervention</span>
                  </>
                )}
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}

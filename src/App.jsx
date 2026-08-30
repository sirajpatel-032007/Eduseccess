import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import Navbar from "./components/Navbar";
import AdminDashboard from "./components/AdminDashboard";
import TeacherDashboard from "./components/TeacherDashboard";
import StudentDashboard from "./components/StudentDashboard";
import LivePredictor from "./components/LivePredictor";
import RealWorldScenarios from "./components/RealWorldScenarios";
import SDGImpact from "./components/SDGImpact";
import Footer from "./components/Footer";
import InterventionModal from "./components/InterventionModal";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("admin");
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [activeInterventionData, setActiveInterventionData] = useState(null);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setActiveTab(userData.role);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab("admin");
  };

  const handleSelectStudent = (id) => {
    setSelectedStudentId(id);
    setActiveTab("teacher");
  };

  const handleTriggerIntervention = (data) => {
    setActiveInterventionData(data);
  };

  // Not logged in â†’ Login Page
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // â”€â”€ ADMIN â†’ Full-screen left-sidebar control hub
  if (currentUser.role === "admin" || activeTab === "admin") {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
        <AdminDashboard
          onLogout={handleLogout}
          onSelectStudent={handleSelectStudent}
        />
        {activeInterventionData && (
          <InterventionModal
            data={activeInterventionData}
            onClose={() => setActiveInterventionData(null)}
            onComplete={(result) => { console.log("Intervention logged:", result); }}
          />
        )}
      </div>
    );
  }

  // â”€â”€ TEACHER â†’ Full-screen left-sidebar mentor workspace
  if (currentUser.role === "teacher" || activeTab === "teacher") {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-purple-500 selection:text-white">
        <TeacherDashboard
          selectedStudentId={selectedStudentId}
          setSelectedStudentId={setSelectedStudentId}
          onTriggerIntervention={handleTriggerIntervention}
          onLogout={handleLogout}
        />
        {activeInterventionData && (
          <InterventionModal
            data={activeInterventionData}
            onClose={() => setActiveInterventionData(null)}
            onComplete={(result) => { console.log("Intervention logged:", result); }}
          />
        )}
      </div>
    );
  }

  // â”€â”€ STUDENT â†’ Full-screen left-sidebar student portal
  if (currentUser.role === "student" || activeTab === "student") {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-white">
        <StudentDashboard
          onTriggerIntervention={handleTriggerIntervention}
          onLogout={handleLogout}
        />
        {activeInterventionData && (
          <InterventionModal
            data={activeInterventionData}
            onClose={() => setActiveInterventionData(null)}
            onComplete={(result) => { console.log("Intervention logged:", result); }}
          />
        )}
      </div>
    );
  }

  // â”€â”€ Fallback for predictor, scenarios, sdg4 tabs (with Navbar/Footer)
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-1 py-6 sm:py-8">
        {activeTab === "predictor" && (
          <LivePredictor onTriggerIntervention={handleTriggerIntervention} />
        )}
        {activeTab === "scenarios" && (
          <RealWorldScenarios setActiveTab={setActiveTab} onSelectStudent={handleSelectStudent} />
        )}
        {activeTab === "sdg4" && (
          <SDGImpact setActiveTab={setActiveTab} />
        )}
      </main>
      <Footer setActiveTab={setActiveTab} />
      {activeInterventionData && (
        <InterventionModal
          data={activeInterventionData}
          onClose={() => setActiveInterventionData(null)}
          onComplete={(result) => { console.log("Intervention logged:", result); }}
        />
      )}
    </div>
  );
}


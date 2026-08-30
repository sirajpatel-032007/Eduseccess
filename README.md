# 🎓 EduSuccess AI - Student Dropout Risk Prediction & Early Intervention System
### 🏆 Smart India Hackathon (SIH) | 🎯 UN SDG 4: Quality Education

**EduSuccess AI** is an advanced, explainable multi-agent artificial intelligence platform designed to identify students at risk of dropping out before failure occurs, and orchestrate automated, closed-loop interventions.

---

## 🌟 Key Highlights & Real-World Features

1. **3 Purpose-Built Interactive Dashboards**:
   - 🏛️ **Admin & Ministry Leadership Dashboard**: Institutional macro-analytics, batch CSV/Excel student ingestion, department risk distribution, intervention fund budget ROI, and SDG 4 target compliance.
   - 👨‍🏫 **Teacher & Faculty Mentor Workspace**: Classroom risk matrix, 360° student health profile, Explainable AI (XAI) feature attribution, attendance heatmaps, and 1-click intervention dispatcher with WhatsApp/SMS notifications.
   - 🎓 **Student & Parent Wellness Portal**: Zero-stigma academic vitality score, attendance safe-zone target forecaster (e.g. *"Attend 4 more classes to clear 75%"*), AI study habit checklist, and confidential counselor booking.

2. **⚡ Interactive Live AI Risk Predictor**:
   - Adjust real-time sliders for **Attendance %**, **Internal Marks**, **LMS Hours**, **Assignment Delay**, **Fee Default Days**, **Commute Distance**, **Income Tier**, and **Stress Level**.
   - Live probability score, Explainable AI (SHAP-style) attribution breakdown, and downloadable PDF Audit report.

3. **🌍 Real-World Scenarios (Field Case Studies)**:
   - **Pooja Patel (Rural Chhota Udepur)**: First-gen student facing agricultural crop loss & night shift burden resolved via emergency scholarship.
   - **Aarav Sharma (Ahmedabad)**: Academic burnout & Math backlog spiral resolved via peer mentoring & weekend remedial cohorts.
   - **Meera Desai (Nadiad to Ahmedabad)**: 55 km commute fatigue causing morning lecture drops resolved via subsidized campus hostel aid.

4. **✨ Fluid Glassmorphic Design & Animations**:
   - Modern dark UI, glowing borders, animated probability gauges, risk alert badges, and confetti celebration effects.

---

## 🚀 How to Run in VS Code (કેવી રીતે Run કરવું)

### Step 1: Open Folder in VS Code
Open the project folder `dropout_risk_prediction_ai` in VS Code (`File` -> `Open Folder...`).

### Step 2: Open Terminal & Run
VS Code માં Terminal ઓપન કરો (`Ctrl + ~` અથવા `Terminal -> New Terminal`) અને નીચેનો કમાન્ડ રન કરો:

```bash
npm run dev
```

### Step 3: View in Browser
તમારા બ્રાઉઝરમાં આપેલ લિંક ઓપન કરો:
👉 **`http://localhost:3000`**

---

## 📦 Project Architecture

```
dropout_risk_prediction_ai/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx               # Header with Live AI Pulse & Alerts
│   │   ├── LandingPage.jsx          # Hero, 4 Analysis Pillars, Mini Simulator
│   │   ├── AdminDashboard.jsx       # Macro KPIs, Batch Ingestion, Fund ROI
│   │   ├── TeacherDashboard.jsx     # 360° Student Drawer, XAI Breakdown
│   │   ├── StudentDashboard.jsx     # Vitality score, Safe-Zone calculator
│   │   ├── LivePredictor.jsx        # Full real-time AI Risk Simulator
│   │   ├── RealWorldScenarios.jsx   # Interactive Field Case Studies
│   │   ├── SDGImpact.jsx            # UN SDG 4 Metrics & Targets
│   │   ├── InterventionModal.jsx    # 1-Click Multi-channel Intervention
│   │   └── Footer.jsx               # Tech Footer & Compliance
│   ├── data/
│   │   └── mockData.js              # Multi-institution sample datasets
│   ├── utils/
│   │   └── aiEngine.js              # Multi-variate Logistic & XAI Engine
│   ├── App.jsx                      # Main View Router & State
│   ├── main.jsx                     # React entrypoint
│   └── index.css                    # Tailwind CSS & custom animations
├── .vscode/                         # VS Code settings & auto-tasks
├── vite.config.js                   # Vite config
├── package.json                     # Dependencies & scripts
└── README.md                        # Documentation
```

---

## 🎯 Alignment with UN SDG 4 (Quality Education)
- **Target 4.1**: Ensures completion of quality tertiary education with zero avoidable dropouts.
- **Target 4.5**: Eliminates gender disparities & provides equity for rural & first-generation learners.
- **Target 4.c**: Empowers faculty mentors with automated early-warning intelligence.

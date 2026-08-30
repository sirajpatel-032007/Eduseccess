export const MOCK_INSTITUTION_STATS = {
  totalStudents: 12450,
  highRiskCount: 842,
  highRiskPercentage: 6.76,
  moderateRiskCount: 1980,
  safeCount: 9628,
  retentionRate: 94.2,
  retentionRateImprovement: "+3.8% YoY",
  interventionsConducted: 1420,
  interventionSuccessRate: 88.4,
  sdg4IndexScore: 91.5,
  dropoutReductionVsLastYear: 32.4, // %
  scholarshipDisbursed: "₹ 48.5 Lakhs",
  counselingHoursProvided: "3,820 hrs",
  remedialSessionsCompleted: 640,
};

export const BRANCH_STATS = [
  { name: "Computer Engineering", total: 3200, highRisk: 140, moderateRisk: 380, safe: 2680, retentionRate: 95.6 },
  { name: "Information Technology", total: 2400, highRisk: 110, moderateRisk: 290, safe: 2000, retentionRate: 95.4 },
  { name: "Mechanical Engineering", total: 2100, highRisk: 195, moderateRisk: 420, safe: 1485, retentionRate: 90.7 },
  { name: "Civil Engineering", total: 1800, highRisk: 185, moderateRisk: 390, safe: 1225, retentionRate: 89.7 },
  { name: "Electrical & Electronics", total: 1650, highRisk: 128, moderateRisk: 310, safe: 1212, retentionRate: 92.2 },
  { name: "Chemical Engineering", total: 1300, highRisk: 84, moderateRisk: 190, safe: 1026, retentionRate: 93.5 },
];

export const SDG4_METRICS = {
  primaryGoal: "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all",
  target4_1: {
    title: "Target 4.1: Equitable Completion Rate",
    current: "94.2%",
    target: "98.0%",
    status: "On Track",
    description: "Ensuring all female and male students complete quality tertiary & vocational education."
  },
  target4_5: {
    title: "Target 4.5: Gender & Socio-Economic Parity",
    current: "0.96 Parity Index",
    target: "1.00 Parity Index",
    status: "Improving (+0.08)",
    description: "Eliminating gender disparities and securing equal access for vulnerable & rural students."
  },
  target4_c: {
    title: "Target 4.c: Qualified Mentorship & Teaching",
    current: "1:15 Mentor Ratio",
    target: "1:12 Mentor Ratio",
    status: "Healthy",
    description: "Substantially increasing supply of qualified counselors and AI-assisted educators."
  }
};

export const REAL_WORLD_SCENARIOS = [
  {
    id: "sc-1",
    title: "Scenario 1: Rural Student Facing Sudden Financial Shock",
    studentName: "Pooja Patel",
    branch: "1st Year - Computer Engineering",
    origin: "Chhota Udepur (Rural Gujarat)",
    background: "First-generation college student whose agricultural family faced crop damage due to unseasonal rains.",
    riskTrigger: "Semester fee payment delayed by 45 days; Attendance dropped from 89% to 54% due to working part-time night shifts.",
    aiDetection: "EduSuccess AI detected a combined anomaly: 35% attendance drop in 14 days + LMS inactivity after 8 PM + fee delay flag.",
    intervention: "AI automatically alerted Faculty Mentor & Institutional Aid Cell. Approved emergency micro-scholarship (₹25,000) within 72 hours and connected with peer-tutoring notes.",
    outcome: "Pooja restored 88% attendance, cleared Semester 1 with 7.8 CGPA, and is now on full merit-cum-means scholarship.",
    riskBefore: 89,
    riskAfter: 14,
    tags: ["Financial Aid", "First-Gen Learner", "Rural Equity"]
  },
  {
    id: "sc-2",
    title: "Scenario 2: Academic Burnout & Math Backlog Spiral",
    studentName: "Aarav Sharma",
    branch: "2nd Year - Mechanical Engineering",
    origin: "Ahmedabad, Gujarat",
    background: "High-scoring in school, but struggled heavily with 'Applied Mathematics & Thermodynamics' in college.",
    riskTrigger: "Failed Mid-Term 1 (scored 12/50), stopped turning in assignments on Moodle LMS, isolated in hostel.",
    aiDetection: "XAI (Explainable AI) flagged consecutive assignment non-submissions (-45% engagement) and failing test curve.",
    intervention: "System scheduled a confidential 1-on-1 counselor appointment and auto-enrolled Aarav in a targeted 10-day weekend remedial math cohort.",
    outcome: "Aarav scored 38/50 in Mid-Term 2, cleared semester with 8.1 CGPA without any backlogs.",
    riskBefore: 82,
    riskAfter: 18,
    tags: ["Academic Remedial", "Mental Health", "Peer Tutoring"]
  },
  {
    id: "sc-3",
    title: "Scenario 3: Long Commute & Attendance Erosion",
    studentName: "Meera Desai",
    branch: "1st Year - Information Technology",
    origin: "Nadiad to Ahmedabad (Commute: 55 km daily)",
    background: "Daily 3-hour train & bus transit resulted in chronic fatigue and missing 8:30 AM core lecture series.",
    riskTrigger: "Morning lecture attendance fell to 41%, leading to exam debarment warning.",
    aiDetection: "EduSuccess AI spatial & schedule correlation revealed that 92% of her absences were restricted to Slot 1 (8:30 AM).",
    intervention: "Academic Dean allotted subsidized hostel accommodation for 1st-year transition + provided recorded lecture catch-up modules.",
    outcome: "Morning attendance jumped to 93%, overall CGPA reached 8.4, and commute fatigue eliminated.",
    riskBefore: 76,
    riskAfter: 11,
    tags: ["Commute Analysis", "Hostel Aid", "Flexible LMS"]
  }
];

export const MOCK_STUDENTS = [
  {
    id: "STU-2024-001",
    name: "Rohan V. Joshi",
    rollNo: "24CE042",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    email: "rohan.joshi@inst.edu.in",
    phone: "+91 98765 43210",
    parentName: "Vijaybhai Joshi (Farmer)",
    parentPhone: "+91 98250 11223",
    preferredLanguage: "Gujarati",
    branch: "Civil Engineering",
    semester: "Semester 3",
    overallRisk: "Critical",
    riskScore: 88, // %
    riskTrend: "Increasing",
    attendance: 52.4, // %
    cgpa: 4.8,
    midtermScore: 32, // %
    lmsEngagementHours: 2.1, // hrs/week (Avg is 9)
    assignmentSubmissionRate: 40, // %
    feePaymentDelayDays: 60,
    commuteDistanceKm: 38,
    familyIncomeTier: "Low (< ₹1.5L / year)",
    firstGenLearner: true,
    mentalHealthStatus: "Stressed / Isolated",
    topRiskDrivers: [
      { factor: "Severe Attendance Drop (52.4%)", weight: 38, impact: "Critical" },
      { factor: "Midterm & Internal Marks (32%)", weight: 29, impact: "High" },
      { factor: "Fee Default Delay (60 Days)", weight: 21, impact: "High" },
      { factor: "LMS Inactivity (2.1 hrs/wk)", weight: 12, impact: "Moderate" }
    ],
    recommendedInterventions: [
      { type: "Financial", action: "Grant Institutional Emergency Aid of ₹15,000 to clear pending dues", priority: "Urgent" },
      { type: "Academic", action: "Assign Peer Tutor for 'Fluid Mechanics' & schedule 3 remedial classes", priority: "High" },
      { type: "Counseling", action: "Schedule 1-on-1 Mentor session with Prof. Mehta", priority: "Urgent" },
      { type: "Parent Communication", action: "Send WhatsApp & SMS alert in Gujarati regarding attendance recovery plan", priority: "Medium" }
    ],
    interventionHistory: [
      { date: "2026-08-10", type: "SMS Alert", note: "Sent automated low-attendance warning in Gujarati to Vijaybhai.", status: "Delivered" },
      { date: "2026-08-18", type: "AI Flagged", note: "Risk increased from 64% to 88% after missing Midterm 1.", status: "Escalated" }
    ]
  },
  {
    id: "STU-2024-002",
    name: "Pooja K. Patel",
    rollNo: "24IT089",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    email: "pooja.patel@inst.edu.in",
    phone: "+91 97234 56789",
    parentName: "Kamleshbhai Patel",
    parentPhone: "+91 98790 44556",
    preferredLanguage: "Gujarati",
    branch: "Information Technology",
    semester: "Semester 1",
    overallRisk: "Critical",
    riskScore: 84,
    riskTrend: "Increasing",
    attendance: 56.0,
    cgpa: 5.1,
    midtermScore: 38,
    lmsEngagementHours: 3.0,
    assignmentSubmissionRate: 50,
    feePaymentDelayDays: 45,
    commuteDistanceKm: 42,
    familyIncomeTier: "Low (< ₹2.0L / year)",
    firstGenLearner: true,
    mentalHealthStatus: "Overwhelmed with shift work",
    topRiskDrivers: [
      { factor: "LMS & Assignment Deficit", weight: 34, impact: "Critical" },
      { factor: "Attendance Decline in 8 AM slots", weight: 32, impact: "Critical" },
      { factor: "Socio-Economic Shift Work Strain", weight: 24, impact: "High" },
      { factor: "Language barrier in Tech English", weight: 10, impact: "Moderate" }
    ],
    recommendedInterventions: [
      { type: "Scholarship", action: "Process MYSY / Institutional Freeship assistance", priority: "Urgent" },
      { type: "Counseling", action: "Hostel accommodation allocation consultation", priority: "High" },
      { type: "Academic", action: "Provide bilingual study notes for Programming in C", priority: "High" }
    ],
    interventionHistory: [
      { date: "2026-08-15", type: "AI Warning", note: "Risk escalated to Critical (>80%). Automated intervention checklist created.", status: "Pending Action" }
    ]
  },
  {
    id: "STU-2024-003",
    name: "Aman Deep Singh",
    rollNo: "24ME015",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    email: "aman.singh@inst.edu.in",
    phone: "+91 98111 22334",
    parentName: "Gurpreet Singh",
    parentPhone: "+91 98111 88990",
    preferredLanguage: "Hindi",
    branch: "Mechanical Engineering",
    semester: "Semester 3",
    overallRisk: "High",
    riskScore: 74,
    riskTrend: "Stable",
    attendance: 64.2,
    cgpa: 5.9,
    midtermScore: 48,
    lmsEngagementHours: 4.5,
    assignmentSubmissionRate: 65,
    feePaymentDelayDays: 15,
    commuteDistanceKm: 12,
    familyIncomeTier: "Middle (₹3L - ₹6L / year)",
    firstGenLearner: false,
    mentalHealthStatus: "Low motivation in Thermodynamics",
    topRiskDrivers: [
      { factor: "Consecutive Absences in Mechanics Lab", weight: 42, impact: "High" },
      { factor: "Internal Test Backlog in Math-3", weight: 35, impact: "High" },
      { factor: "LMS Submission Lag (-5 days avg)", weight: 23, impact: "Moderate" }
    ],
    recommendedInterventions: [
      { type: "Mentorship", action: "Connect with Senior Peer Mentor (Kavya - 4th Yr)", priority: "High" },
      { type: "Remedial", action: "Enroll in 5-day Lab Revision Bootcamp", priority: "High" }
    ],
    interventionHistory: [
      { date: "2026-08-05", type: "Counseling", note: "1st Mentor meeting conducted. Student reported difficulty in CAD software.", status: "Completed" }
    ]
  },
  {
    id: "STU-2024-004",
    name: "Kavita S. Solanki",
    rollNo: "24CS112",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    email: "kavita.solanki@inst.edu.in",
    phone: "+91 99240 66778",
    parentName: "Shantilal Solanki",
    parentPhone: "+91 99240 11990",
    preferredLanguage: "Gujarati",
    branch: "Computer Engineering",
    semester: "Semester 2",
    overallRisk: "Moderate",
    riskScore: 58,
    riskTrend: "Decreasing",
    attendance: 72.8,
    cgpa: 6.8,
    midtermScore: 62,
    lmsEngagementHours: 7.2,
    assignmentSubmissionRate: 80,
    feePaymentDelayDays: 0,
    commuteDistanceKm: 18,
    familyIncomeTier: "Middle",
    firstGenLearner: true,
    mentalHealthStatus: "Stable",
    topRiskDrivers: [
      { factor: "Attendance borderline 72.8% (Target >= 75%)", weight: 52, impact: "Moderate" },
      { factor: "Drop in Data Structures quiz marks", weight: 30, impact: "Moderate" },
      { factor: "Commute delay issues", weight: 18, impact: "Low" }
    ],
    recommendedInterventions: [
      { type: "Proactive Alert", action: "Prompt student with 'Need 4 more lectures to reach safe 75%'", priority: "Medium" }
    ],
    interventionHistory: [
      { date: "2026-08-12", type: "Automated Push", note: "Congratulated for submitting 3 assignments on time.", status: "Delivered" }
    ]
  },
  {
    id: "STU-2024-005",
    name: "Devang M. Bhatt",
    rollNo: "24EE033",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    email: "devang.bhatt@inst.edu.in",
    phone: "+91 98980 12345",
    parentName: "Mukeshbhai Bhatt",
    parentPhone: "+91 98980 67890",
    preferredLanguage: "Gujarati",
    branch: "Electrical & Electronics",
    semester: "Semester 4",
    overallRisk: "Low",
    riskScore: 16,
    riskTrend: "Stable",
    attendance: 92.5,
    cgpa: 8.9,
    midtermScore: 88,
    lmsEngagementHours: 12.4,
    assignmentSubmissionRate: 98,
    feePaymentDelayDays: 0,
    commuteDistanceKm: 6,
    familyIncomeTier: "High / Middle",
    firstGenLearner: false,
    mentalHealthStatus: "Excellent / High Engagement",
    topRiskDrivers: [
      { factor: "No critical risk drivers detected", weight: 100, impact: "Safe" }
    ],
    recommendedInterventions: [
      { type: "Honors Track", action: "Recommend for Undergraduate AI Research Fellowship & Peer Mentor Leader", priority: "Low" }
    ],
    interventionHistory: []
  },
  {
    id: "STU-2024-006",
    name: "Ananya R. Sen",
    rollNo: "24CS078",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    email: "ananya.sen@inst.edu.in",
    phone: "+91 98300 44556",
    parentName: "Rabindra Sen",
    parentPhone: "+91 98300 99887",
    preferredLanguage: "English",
    branch: "Computer Engineering",
    semester: "Semester 2",
    overallRisk: "Low",
    riskScore: 22,
    riskTrend: "Decreasing",
    attendance: 88.0,
    cgpa: 8.4,
    midtermScore: 82,
    lmsEngagementHours: 10.5,
    assignmentSubmissionRate: 95,
    feePaymentDelayDays: 0,
    commuteDistanceKm: 8,
    familyIncomeTier: "Middle",
    firstGenLearner: false,
    mentalHealthStatus: "Good",
    topRiskDrivers: [
      { factor: "Minor attendance dip due to viral illness", weight: 70, impact: "Low" },
      { factor: "All assignments up to date", weight: 30, impact: "Safe" }
    ],
    recommendedInterventions: [
      { type: "Peer Mentor", action: "Invite to mentor students in CS101 Python", priority: "Low" }
    ],
    interventionHistory: []
  }
];

export const INTERVENTION_TEMPLATES = [
  {
    id: "int-1",
    title: "Emergency Financial Aid & Fee Installment Protocol",
    category: "Financial Support",
    icon: "BadgeIndianRupee",
    description: "Initiates instant fee deferral, connects student with institutional alumni emergency corpus and government DBT scholarships (MYSY, NSP, PM-USP).",
    sla: "48 - 72 hours",
    successRate: "92%"
  },
  {
    id: "int-2",
    title: "1-on-1 Academic Remedial & Peer Tutoring",
    category: "Academic Recovery",
    icon: "GraduationCap",
    description: "Pairs student with a top-performing 4th-year student and reserves 6 hours of faculty-guided doubt-solving sessions.",
    sla: "Instant match (24 hrs)",
    successRate: "86%"
  },
  {
    id: "int-3",
    title: "Confidential Mental Health & Wellness Counseling",
    category: "Psychological & Wellness",
    icon: "HeartPulse",
    description: "Zero-stigma, private counseling booking with campus clinical psychologist for stress, exam anxiety, hostel adjustment, or family grief.",
    sla: "Same-day booking",
    successRate: "89%"
  },
  {
    id: "int-4",
    title: "Multilingual Parent-Teacher Engagement Dispatch",
    category: "Family Communication",
    icon: "MessageSquareText",
    description: "Dispatches friendly, constructive attendance and milestone updates in Gujarati, Hindi, or English via WhatsApp and SMS without panic triggers.",
    sla: "Instant automated dispatch",
    successRate: "94%"
  }
];

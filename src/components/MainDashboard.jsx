import React, { useState } from 'react';
import { 
  Sparkles, Search, Bell, HelpCircle, Settings, Calendar, LogOut, 
  ShieldAlert, Users, TrendingUp, TrendingDown, CheckCircle2, AlertTriangle, 
  Clock, BookOpen, DollarSign, HeartHandshake, FileText, Download, Layers, 
  ChevronRight, Plus, Send, UserPlus, Activity, Database, X, FileSpreadsheet
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MainDashboard({ user, onLogout }) {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickActionModal, setQuickActionModal] = useState(null);
  const [selectedStudentDetail, setSelectedStudentDetail] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const highRiskStudents = [
    {
      id: 'STU-1',
      name: 'Tanmay Kulkarni',
      rollNo: '24DS004',
      branch: 'AI & Data Science',
      semester: 'Sem 3',
      riskScore: 86,
      attendance: 55,
      cgpa: 5.1,
      reason: '4 Active Backlogs',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      trend: 'up'
    },
    {
      id: 'STU-2',
      name: 'Anjali Desai',
      rollNo: '22CE102',
      branch: 'Computer Engg.',
      semester: 'Sem 4',
      riskScore: 82,
      attendance: 56,
      cgpa: 6.5,
      reason: 'Attendance 56%',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      trend: 'up'
    },
    {
      id: 'STU-3',
      name: 'Aarohi Mehta',
      rollNo: '21CL041',
      branch: 'Civil',
      semester: 'Sem 1',
      riskScore: 78,
      attendance: 77,
      cgpa: 5.25,
      reason: '1 Active Backlogs',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      trend: 'down'
    },
    {
      id: 'STU-4',
      name: 'Pranav Mehta',
      rollNo: '23ME027',
      branch: 'Mechanical',
      semester: 'Sem 3',
      riskScore: 76,
      attendance: 50,
      cgpa: 7.4,
      reason: 'Low Attendance (50%)',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      trend: 'up'
    },
    {
      id: 'STU-5',
      name: 'Mehak Joshi',
      rollNo: '21EE011',
      branch: 'Electrical',
      semester: 'Sem 4',
      riskScore: 74,
      attendance: 56,
      cgpa: 5.45,
      reason: '1 Active Backlogs',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      trend: 'down'
    }
  ];

  const sidebarNav = [
    {
      section: 'STUDENT ANALYTICS',
      items: [
        { id: 'overview', label: 'Risk Overview', icon: ShieldAlert },
        { id: 'students', label: 'Students', icon: Users },
        { id: 'prediction', label: 'Risk Prediction', icon: Sparkles },
        { id: 'interventions', label: 'Interventions', icon: Activity },
        { id: 'alerts', label: 'Alerts & Notifications', icon: Bell },
      ]
    },
    {
      section: 'LEARNING INSIGHTS',
      items: [
        { id: 'attendance', label: 'Attendance', icon: Clock },
        { id: 'academics', label: 'Academic Performance', icon: BookOpen },
        { id: 'behavior', label: 'Learning Behavior', icon: Layers },
        { id: 'socioeconomic', label: 'Socio-economic Factors', icon: DollarSign },
      ]
    },
    {
      section: 'INTERVENTION & SUPPORT',
      items: [
        { id: 'plans', label: 'Intervention Plans', icon: FileText },
        { id: 'mentors', label: 'Mentor Management', icon: Users },
        { id: 'counseling', label: 'Counseling & Support', icon: HeartHandshake },
      ]
    },
    {
      section: 'REPORTS & ANALYTICS',
      items: [
        { id: 'impact', label: 'Impact Tracking', icon: TrendingUp },
        { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
        { id: 'export', label: 'Export Data', icon: Download },
        { id: 'blockchain', label: 'Blockchain Ledger', icon: Database },
      ]
    }
  ];

  const handleActionClick = (actionName) => {
    setQuickActionModal(actionName);
  };

  const handleActionComplete = (e) => {
    e.preventDefault();
    confetti({ particleCount: 60, spread: 70 });
    showToast(quickActionModal + ' processed successfully!');
    setQuickActionModal(null);
  };

  return (
    <div className='min-h-screen bg-[#f8fafc] text-slate-800 flex font-sans antialiased'>
      
      {toast && (
        <div className='fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-slate-900 text-white shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in'>
          <CheckCircle2 className='w-5 h-5 text-emerald-400' />
          <span className='text-xs font-semibold'>{toast}</span>
        </div>
      )}

      {/* 1. LEFT SIDEBAR */}
      <aside className='w-64 bg-white border-r border-slate-200 flex flex-col justify-between h-screen sticky top-0 z-30 shadow-sm'>
        <div>
          {/* Brand */}
          <div className='p-4 border-b border-slate-100 flex items-center gap-3'>
            <div className='w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200'>
              <Sparkles className='w-5 h-5' />
            </div>
            <div>
              <div className='font-extrabold text-sm text-slate-900 tracking-tight'>EduSuccess AI</div>
              <span className='text-[10px] text-emerald-600 font-semibold block'>AI Active & Real-time</span>
            </div>
          </div>

          {/* Admin Dashboard Active Pill Button */}
          <div className='p-3'>
            <button className='w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-indigo-900 text-white text-xs font-bold shadow-md'>
              <ShieldAlert className='w-4 h-4 text-indigo-300' />
              <span>Admin Dashboard</span>
            </button>
          </div>

          {/* Sidebar Menu Groups */}
          <div className='px-3 pb-4 space-y-4 overflow-y-auto max-h-[calc(100vh-220px)] scrollbar-none'>
            {sidebarNav.map((group, idx) => (
              <div key={idx} className='space-y-1'>
                <div className='px-3 text-[9px] font-extrabold tracking-wider text-slate-400 uppercase'>
                  {group.section}
                </div>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveMenu(item.id);
                        if (item.id === 'students') {
                          showToast('Loaded active student roster (83 records)');
                        }
                      }}
                      className={'w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ' + (
                        isActive 
                          ? 'bg-slate-100 text-indigo-700 font-bold' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      )}
                    >
                      <Icon className={'w-3.5 h-3.5 ' + (isActive ? 'text-indigo-600' : 'text-slate-400')} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Profile with LOGOUT button */}
        <div className='p-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between'>
          <div className='flex items-center gap-2.5 truncate'>
            <div className='w-8 h-8 rounded-lg bg-indigo-700 text-white font-bold flex items-center justify-center text-xs flex-shrink-0'>
              A
            </div>
            <div className='truncate'>
              <div className='text-xs font-bold text-slate-900 truncate'>Dr. Vikram Seth</div>
              <div className='text-[10px] text-slate-500 truncate'>System Administrator</div>
            </div>
          </div>

          <button
            onClick={onLogout}
            className='p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition'
            title='Logout to Login Page'
          >
            <LogOut className='w-4 h-4' />
          </button>
        </div>
      </aside>

      {/* 2. MAIN VIEW AREA */}
      <div className='flex-1 flex flex-col min-w-0'>
        
        {/* Top Header Navbar */}
        <header className='h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20'>
          
          {/* Search Bar */}
          <div className='relative w-96'>
            <Search className='w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
            <input
              type='text'
              placeholder='Search students, reports, alerts, interventions... (ctrl K)'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500'
            />
          </div>

          {/* Right Header Controls */}
          <div className='flex items-center gap-3'>
            <span className='px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-semibold'>
              Admin Mode
            </span>

            <button className='p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100'>
              <HelpCircle className='w-4 h-4' />
            </button>

            <button className='p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100'>
              <Settings className='w-4 h-4' />
            </button>

            <div className='flex items-center gap-1.5 text-xs text-slate-600 font-medium px-2 py-1 bg-slate-50 rounded-lg border border-slate-200'>
              <Calendar className='w-3.5 h-3.5 text-slate-400' />
              <span>Today, Aug 23, 2026</span>
            </div>

            <div className='relative'>
              <button className='p-1.5 rounded-lg text-slate-500 hover:bg-slate-100'>
                <Bell className='w-4 h-4' />
                <span className='absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500'></span>
              </button>
            </div>

            <div onClick={onLogout} title='Click to Sign Out' className='flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer hover:opacity-80 transition'>
              <div className='w-7 h-7 rounded-lg bg-indigo-700 text-white font-bold flex items-center justify-center text-xs'>
                A
              </div>
              <div className='hidden sm:block text-left'>
                <span className='text-xs font-bold text-slate-800 block leading-tight'>Dr. Vikram Seth</span>
                <span className='text-[10px] text-slate-400'>System Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Main Content */}
        <main className='p-6 space-y-6 flex-1 overflow-y-auto'>
          
          {/* 1. TOP METRIC CARDS (6 Cards Row matching image) */}
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4'>
            
            {/* 1. Total Students */}
            <div className='bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden stat-card hover:border-indigo-200 cursor-pointer'>
              <div className='flex justify-between items-start'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-wider'>TOTAL STUDENTS</span>
                <Users className='w-3.5 h-3.5 text-blue-500' />
              </div>
              <div className='text-2xl font-extrabold text-slate-900 mt-2'>83</div>
              <div className='flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-100'>
                <span className='text-blue-600 font-bold'>100% Real Live</span>
                <span className='text-slate-400'>Active Database</span>
              </div>
            </div>

            {/* 2. Low Risk */}
            <div className='bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden stat-card hover:border-indigo-200 cursor-pointer'>
              <div className='flex justify-between items-start'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-wider'>LOW RISK</span>
                <div className='w-3.5 h-3.5 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin'></div>
              </div>
              <div className='text-2xl font-extrabold text-emerald-600 mt-2'>12</div>
              <div className='flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-100'>
                <span className='text-emerald-600 font-bold'>14.5% of total</span>
                <span className='text-slate-400'>Safe Current</span>
              </div>
            </div>

            {/* 3. Medium Risk */}
            <div className='bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden stat-card hover:border-indigo-200 cursor-pointer'>
              <div className='flex justify-between items-start'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-wider'>MEDIUM RISK</span>
                <div className='w-3.5 h-3.5 rounded-full border-2 border-amber-500 border-t-transparent animate-spin'></div>
              </div>
              <div className='text-2xl font-extrabold text-amber-600 mt-2'>21</div>
              <div className='flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-100'>
                <span className='text-amber-600 font-bold'>25.3% of total</span>
                <span className='text-slate-400'>Watchlist</span>
              </div>
            </div>

            {/* 4. High Risk */}
            <div className='bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden stat-card hover:border-indigo-200 cursor-pointer'>
              <div className='flex justify-between items-start'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-wider'>HIGH RISK</span>
                <div className='w-3.5 h-3.5 rounded-full border-2 border-rose-500 border-t-transparent animate-spin'></div>
              </div>
              <div className='text-2xl font-extrabold text-rose-600 mt-2'>50</div>
              <div className='flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-100'>
                <span className='text-rose-600 font-bold'>60.2% of total</span>
                <span className='text-slate-400'>Critical Watch</span>
              </div>
            </div>

            {/* 5. Interventions */}
            <div className='bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden stat-card hover:border-indigo-200 cursor-pointer'>
              <div className='flex justify-between items-start'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-wider'>INTERVENTIONS</span>
                <Activity className='w-3.5 h-3.5 text-cyan-500' />
              </div>
              <div className='text-2xl font-extrabold text-slate-900 mt-2'>117</div>
              <div className='flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-100'>
                <span className='text-cyan-600 font-bold'>Active Queue</span>
                <span className='text-slate-400'>Dynamic</span>
              </div>
            </div>

            {/* 6. Success Rate */}
            <div className='bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden stat-card hover:border-indigo-200 cursor-pointer'>
              <div className='flex justify-between items-start'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-wider'>SUCCESS RATE</span>
                <div className='w-3.5 h-3.5 rounded-full border-2 border-purple-500 border-t-transparent'></div>
              </div>
              <div className='text-2xl font-extrabold text-purple-600 mt-2'>72%</div>
              <div className='flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-100'>
                <span className='text-purple-600 font-bold'>+12% Growth</span>
                <span className='text-slate-400'>Platform AI</span>
              </div>
            </div>

          </div>

          {/* 2. SECOND ROW: CHARTS & HIGH RISK ALERTS */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
            
            {/* Donut Chart: Risk Distribution Overview (4 cols) */}
            <div className='lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-lift card-lift'>
              <h3 className='font-bold text-xs text-slate-900'>Risk Distribution Overview</h3>
              
              <div className='flex items-center justify-center py-2'>
                <div className='relative w-36 h-36 flex items-center justify-center'>
                  <svg className='w-full h-full transform -rotate-90' viewBox='0 0 36 36'>
                    <circle cx='18' cy='18' r='14' fill='transparent' stroke='#10b981' strokeWidth='4' strokeDasharray='14.5 85.5' strokeDashoffset='0'></circle>
                    <circle cx='18' cy='18' r='14' fill='transparent' stroke='#f59e0b' strokeWidth='4' strokeDasharray='25.3 74.7' strokeDashoffset='-14.5'></circle>
                    <circle cx='18' cy='18' r='14' fill='transparent' stroke='#ef4444' strokeWidth='4' strokeDasharray='60.2 39.8' strokeDashoffset='-39.8'></circle>
                  </svg>
                  <div className='absolute text-center'>
                    <span className='text-xl font-extrabold text-slate-900 block'>83</span>
                    <span className='text-[9px] text-slate-400 uppercase font-semibold'>STUDENTS</span>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className='space-y-1.5 text-xs'>
                <div className='flex justify-between items-center text-[11px]'>
                  <div className='flex items-center gap-2'>
                    <span className='w-2.5 h-2.5 rounded-full bg-emerald-500'></span>
                    <span className='text-slate-600'>Low Risk</span>
                  </div>
                  <span className='font-bold text-slate-800'>12 (14.5%)</span>
                </div>

                <div className='flex justify-between items-center text-[11px]'>
                  <div className='flex items-center gap-2'>
                    <span className='w-2.5 h-2.5 rounded-full bg-amber-500'></span>
                    <span className='text-slate-600'>Medium Risk</span>
                  </div>
                  <span className='font-bold text-slate-800'>21 (25.3%)</span>
                </div>

                <div className='flex justify-between items-center text-[11px]'>
                  <div className='flex items-center gap-2'>
                    <span className='w-2.5 h-2.5 rounded-full bg-rose-500'></span>
                    <span className='text-slate-600'>High Risk</span>
                  </div>
                  <span className='font-bold text-slate-800'>50 (60.2%)</span>
                </div>
              </div>
            </div>

            {/* Line Chart: Risk Trend Last 6 Months (5 cols) */}
            <div className='lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-lift card-lift'>
              <div className='flex justify-between items-center'>
                <h3 className='font-bold text-xs text-slate-900'>Risk Trend (Last 6 Months)</h3>
                <div className='flex items-center gap-3 text-[10px]'>
                  <span className='flex items-center gap-1 text-rose-600 font-semibold'>
                    <span className='w-2 h-0.5 bg-rose-500'></span> High (50)
                  </span>
                  <span className='flex items-center gap-1 text-amber-600 font-semibold'>
                    <span className='w-2 h-0.5 bg-amber-500'></span> Medium (21)
                  </span>
                  <span className='flex items-center gap-1 text-emerald-600 font-semibold'>
                    <span className='w-2 h-0.5 bg-emerald-500'></span> Low (12)
                  </span>
                </div>
              </div>

              {/* Trend Chart Graphic */}
              <div className='h-44 w-full pt-4'>
                <svg className='w-full h-full' viewBox='0 0 300 120'>
                  <line x1='20' y1='20' x2='280' y2='20' stroke='#f1f5f9' strokeWidth='1' />
                  <line x1='20' y1='50' x2='280' y2='50' stroke='#f1f5f9' strokeWidth='1' />
                  <line x1='20' y1='80' x2='280' y2='80' stroke='#f1f5f9' strokeWidth='1' />
                  <line x1='20' y1='110' x2='280' y2='110' stroke='#e2e8f0' strokeWidth='1' />

                  {/* High Risk line */}
                  <polyline fill='none' stroke='#ef4444' strokeWidth='2' points='30,30 80,35 130,42 180,48 230,52 270,55' />
                  <circle cx='270' cy='55' r='3' fill='#ef4444' />

                  {/* Medium Risk line */}
                  <polyline fill='none' stroke='#f59e0b' strokeWidth='2' points='30,75 80,78 130,80 180,82 230,83 270,82' />
                  <circle cx='270' cy='82' r='3' fill='#f59e0b' />

                  {/* Low Risk line */}
                  <polyline fill='none' stroke='#10b981' strokeWidth='2' points='30,100 80,98 130,96 180,95 230,93 270,92' />
                  <circle cx='270' cy='92' r='3' fill='#10b981' />
                </svg>

                <div className='flex justify-between text-[9px] text-slate-400 px-4'>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                </div>
              </div>
            </div>

            {/* High Risk Alerts List (3 cols) */}
            <div className='lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 card-lift flex flex-col justify-between card-lift'>
              <div>
                <div className='flex justify-between items-center mb-3'>
                  <h3 className='font-bold text-xs text-slate-900 flex items-center gap-1.5'>
                    <span className='w-2 h-2 rounded-full bg-rose-500'></span>
                    <span>High Risk Alerts (50)</span>
                  </h3>
                  <button className='text-[10px] text-indigo-600 font-semibold hover:underline'>
                    View All
                  </button>
                </div>

                <div className='space-y-2'>
                  <div className='p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between text-xs'>
                    <div>
                      <span className='font-bold text-slate-900 block text-[11px]'>Tanmay Kulkarni</span>
                      <span className='text-[10px] text-slate-500'>AI & DS - Sem 3</span>
                    </div>
                    <span className='px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700'>
                      Risk: 86%
                    </span>
                  </div>

                  <div className='p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between text-xs'>
                    <div>
                      <span className='font-bold text-slate-900 block text-[11px]'>Anjali Desai</span>
                      <span className='text-[10px] text-slate-500'>Computer Engg. - Sem 4</span>
                    </div>
                    <span className='px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700'>
                      Risk: 82%
                    </span>
                  </div>

                  <div className='p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between text-xs'>
                    <div>
                      <span className='font-bold text-slate-900 block text-[11px]'>Aarohi Mehta</span>
                      <span className='text-[10px] text-slate-500'>Civil - Sem 1</span>
                    </div>
                    <span className='px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700'>
                      Risk: 78%
                    </span>
                  </div>
                </div>
              </div>

              <div className='pt-2 border-t border-slate-100 text-center'>
                <button 
                  onClick={() => showToast('Opening all 50 active alerts...')}
                  className='text-[11px] text-indigo-600 font-bold hover:underline'
                >
                  View All Alerts →
                </button>
              </div>
            </div>

          </div>

          {/* 3. THIRD ROW: TOP HIGH RISK STUDENTS TABLE, INTERVENTION EFFECTIVENESS & QUICK ACTIONS */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
            
            {/* Top High Risk Students Table (5 cols) */}
            <div className='lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 card-lift'>
              <div className='flex justify-between items-center'>
                <h3 className='font-bold text-xs text-slate-900'>Top High Risk Students (50)</h3>
                <button className='text-[10px] text-indigo-600 font-semibold hover:underline'>
                  View All (50)
                </button>
              </div>

              <div className='overflow-x-auto'>
                <table className='w-full text-left text-xs'>
                  <thead className='text-slate-400 text-[10px] uppercase border-b border-slate-100'>
                    <tr>
                      <th className='pb-2'>Student</th>
                      <th className='pb-2'>Risk</th>
                      <th className='pb-2'>Att.</th>
                      <th className='pb-2'>CGPA</th>
                      <th className='pb-2'>Reason</th>
                      <th className='pb-2 text-right'>Trend</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-slate-100 text-[11px]'>
                    {highRiskStudents.map((stu) => (
                      <tr 
                        key={stu.id} 
                        onClick={() => setSelectedStudentDetail(stu)}
                        className='hover:bg-slate-50 cursor-pointer transition'
                      >
                        <td className='py-2.5 flex items-center gap-2'>
                          <img src={stu.avatar} alt={stu.name} className='w-6 h-6 rounded-full object-cover' />
                          <div>
                            <span className='font-bold text-slate-900 block'>{stu.name}</span>
                            <span className='text-[9px] text-slate-400'>{stu.branch} | {stu.rollNo}</span>
                          </div>
                        </td>
                        <td className='py-2.5 font-bold text-rose-600'>{stu.riskScore}%</td>
                        <td className='py-2.5 text-slate-600'>{stu.attendance}%</td>
                        <td className='py-2.5 font-semibold text-slate-800'>{stu.cgpa}</td>
                        <td className='py-2.5 text-slate-500 text-[10px]'>{stu.reason}</td>
                        <td className='py-2.5 text-right font-bold text-rose-500'>
                          {stu.trend === 'up' ? '↗' : '↘'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Intervention Effectiveness (3 cols) */}
            <div className='lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-lift card-lift'>
              <h3 className='font-bold text-xs text-slate-900'>Intervention Effectiveness</h3>

              <div className='flex items-center gap-3'>
                <div className='w-16 h-16 rounded-full border-4 border-indigo-600 border-t-indigo-200 flex items-center justify-center'>
                  <span className='text-sm font-extrabold text-slate-900'>72%</span>
                </div>
                <div>
                  <span className='text-xs font-bold text-slate-900 block'>Overall Success Rate</span>
                  <span className='text-[10px] text-emerald-600 font-semibold'>↗ 12% from last month</span>
                </div>
              </div>

              <div className='space-y-2 text-xs pt-2 border-t border-slate-100'>
                <div className='flex justify-between items-center text-[11px]'>
                  <span className='text-slate-500'>• Active Plans</span>
                  <span className='font-bold text-slate-800'>117</span>
                </div>
                <div className='flex justify-between items-center text-[11px]'>
                  <span className='text-slate-500'>• Improvement Observed</span>
                  <span className='font-bold text-emerald-600'>37</span>
                </div>
                <div className='flex justify-between items-center text-[11px]'>
                  <span className='text-slate-500'>• Action Required</span>
                  <span className='font-bold text-rose-600'>50</span>
                </div>
              </div>

              <div className='p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-between text-[11px]'>
                <span className='text-slate-600 font-medium'>Improvement in last 30 days:</span>
                <span className='font-extrabold text-indigo-700'>23</span>
              </div>
            </div>

            {/* Quick Actions (4 cols) */}
            <div className='lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 card-lift'>
              <h3 className='font-bold text-xs text-slate-900'>Quick Actions</h3>

              <div className='grid grid-cols-2 gap-2.5'>
                <button
                  onClick={() => handleActionClick('Add Student')}
                  className='p-3 rounded-xl bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 text-left transition flex items-center gap-2'
                >
                  <Plus className='w-4 h-4 text-blue-600' />
                  <span className='text-xs font-bold text-slate-800'>Add Student</span>
                </button>

                <button
                  onClick={() => handleActionClick('Intervention Protocol')}
                  className='p-3 rounded-xl bg-purple-50/70 border border-purple-100 hover:bg-purple-100/70 text-left transition flex items-center gap-2'
                >
                  <Activity className='w-4 h-4 text-purple-600' />
                  <span className='text-xs font-bold text-slate-800'>Intervention</span>
                </button>

                <button
                  onClick={() => handleActionClick('Assign Mentor')}
                  className='p-3 rounded-xl bg-cyan-50/70 border border-cyan-100 hover:bg-cyan-100/70 text-left transition flex items-center gap-2'
                >
                  <UserPlus className='w-4 h-4 text-cyan-600' />
                  <span className='text-xs font-bold text-slate-800'>Assign Mentor</span>
                </button>

                <button
                  onClick={() => handleActionClick('Send Multilingual Alert')}
                  className='p-3 rounded-xl bg-rose-50/70 border border-rose-100 hover:bg-rose-100/70 text-left transition flex items-center gap-2'
                >
                  <Send className='w-4 h-4 text-rose-600' />
                  <span className='text-xs font-bold text-slate-800'>Send Alert</span>
                </button>

                <button
                  onClick={() => handleActionClick('Generate Audit Report')}
                  className='p-3 rounded-xl bg-sky-50/70 border border-sky-100 hover:bg-sky-100/70 text-left transition flex items-center gap-2'
                >
                  <FileText className='w-4 h-4 text-sky-600' />
                  <span className='text-xs font-bold text-slate-800'>Gen Report</span>
                </button>

                <button
                  onClick={() => handleActionClick('AI Personalized Plan')}
                  className='p-3 rounded-xl bg-violet-50/70 border border-violet-100 hover:bg-violet-100/70 text-left transition flex items-center gap-2'
                >
                  <Sparkles className='w-4 h-4 text-violet-600' />
                  <span className='text-xs font-bold text-slate-800'>AI Plan</span>
                </button>
              </div>
            </div>

          </div>

          {/* 4. FOURTH ROW: DEPARTMENT RISK OVERVIEW (83 Students Enrolled) */}
          <div className='bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-lift card-lift'>
            <div className='flex justify-between items-center'>
              <h3 className='font-bold text-xs text-slate-900'>
                Department Risk Overview (83 Students Enrolled)
              </h3>
              <button 
                onClick={() => showToast('Downloading full department retention telemetry report...')}
                className='text-[11px] text-indigo-600 font-bold hover:underline'
              >
                View Detailed Report →
              </button>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3'>
              
              <div className='p-3.5 rounded-xl border border-rose-200 bg-rose-50/30 space-y-1'>
                <span className='text-xs font-bold text-slate-800 block'>Computer Engineering</span>
                <span className='text-[11px] text-rose-600 font-extrabold block'>High Risk: 67% (15 Students)</span>
              </div>

              <div className='p-3.5 rounded-xl border border-blue-200 bg-blue-50/30 space-y-1'>
                <span className='text-xs font-bold text-slate-800 block'>Information Technology</span>
                <span className='text-[11px] text-blue-600 font-extrabold block'>High Risk: 0% (0 Students)</span>
              </div>

              <div className='p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/30 space-y-1'>
                <span className='text-xs font-bold text-slate-800 block'>Electronics & Comm.</span>
                <span className='text-[11px] text-emerald-600 font-extrabold block'>High Risk: 60% (16 Students)</span>
              </div>

              <div className='p-3.5 rounded-xl border border-purple-200 bg-purple-50/30 space-y-1'>
                <span className='text-xs font-bold text-slate-800 block'>Mechanical Engineering</span>
                <span className='text-[11px] text-purple-600 font-extrabold block'>High Risk: 56% (15 Students)</span>
              </div>

              <div className='p-3.5 rounded-xl border border-amber-200 bg-amber-50/30 space-y-1'>
                <span className='text-xs font-bold text-slate-800 block'>Civil Engineering</span>
                <span className='text-[11px] text-amber-600 font-extrabold block'>High Risk: 58% (15 Students)</span>
              </div>

            </div>
          </div>

        </main>
      </div>

      {/* QUICK ACTION MODAL */}
      {quickActionModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in'>
          <div className='bg-white max-w-md w-full rounded-2xl p-6 shadow-2xl border border-slate-200 relative'>
            <div className='flex justify-between items-center pb-3 border-b border-slate-100'>
              <h3 className='font-bold text-sm text-slate-900'>{quickActionModal}</h3>
              <button onClick={() => setQuickActionModal(null)} className='text-slate-400 hover:text-slate-600'>
                <X className='w-4 h-4' />
              </button>
            </div>

            <form onSubmit={handleActionComplete} className='space-y-4 mt-4'>
              <div>
                <label className='block text-xs font-semibold text-slate-700 mb-1'>Target Student / Batch</label>
                <select className='w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs'>
                  <option>Tanmay Kulkarni (24DS004) - Risk: 86%</option>
                  <option>Anjali Desai (22CE102) - Risk: 82%</option>
                  <option>Aarohi Mehta (21CL041) - Risk: 78%</option>
                  <option>Pranav Mehta (23ME027) - Risk: 76%</option>
                </select>
              </div>

              <div>
                <label className='block text-xs font-semibold text-slate-700 mb-1'>Action Description & Notes</label>
                <textarea 
                  rows='3'
                  defaultValue='Enroll in 10-day intensive math & attendance recovery cohort.'
                  className='w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs'
                ></textarea>
              </div>

              <button
                type='submit'
                className='w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-md'
              >
                Execute {quickActionModal}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* STUDENT 360° DRAWER */}
      {selectedStudentDetail && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in'>
          <div className='bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4'>
            <div className='flex justify-between items-start pb-3 border-b border-slate-100'>
              <div className='flex items-center gap-3'>
                <img src={selectedStudentDetail.avatar} alt={selectedStudentDetail.name} className='w-12 h-12 rounded-xl object-cover' />
                <div>
                  <h3 className='font-bold text-sm text-slate-900'>{selectedStudentDetail.name}</h3>
                  <p className='text-xs text-slate-500'>{selectedStudentDetail.branch} | {selectedStudentDetail.rollNo}</p>
                </div>
              </div>
              <button onClick={() => setSelectedStudentDetail(null)} className='text-slate-400 hover:text-slate-600'>
                <X className='w-4 h-4' />
              </button>
            </div>

            <div className='grid grid-cols-3 gap-2 text-center p-3 bg-slate-50 rounded-xl'>
              <div>
                <span className='text-[10px] text-slate-400'>Risk Score</span>
                <div className='text-base font-extrabold text-rose-600'>{selectedStudentDetail.riskScore}%</div>
              </div>
              <div>
                <span className='text-[10px] text-slate-400'>Attendance</span>
                <div className='text-base font-extrabold text-slate-800'>{selectedStudentDetail.attendance}%</div>
              </div>
              <div>
                <span className='text-[10px] text-slate-400'>Current CGPA</span>
                <div className='text-base font-extrabold text-slate-800'>{selectedStudentDetail.cgpa}</div>
              </div>
            </div>

            <div className='space-y-2 text-xs'>
              <div className='p-2.5 rounded-lg bg-rose-50 border border-rose-100 text-rose-800 font-medium'>
                Primary Risk Factor: {selectedStudentDetail.reason}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedStudentDetail(null);
                handleActionClick('Intervention Protocol');
              }}
              className='w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold'
            >
              Launch Direct Intervention Protocol
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

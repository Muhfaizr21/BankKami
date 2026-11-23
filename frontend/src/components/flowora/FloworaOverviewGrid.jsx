import React, { useState } from 'react';
import {
  HeroPersonaPortrait,
  SunCloudWeatherSvg,
  RobotAssistantSvg,
  AvatarCircle,
  BotanicalLeafArtSvg,
} from './FloworaIcons';

/**
 * FloworaOverviewGrid - 100% Exact Layout Match dengan Referensi Flowora
 * Menampilkan Hero Banner + 4 Stat Cards, 3-Col Mid Row (Earnings Chart, Productivity Donut,
 * Team Activity), 2-Col Lower Row (Recent Projects + Quick Actions), Right Column
 * (Calendar, Upcoming Tasks, Flowora AI Robot Assistant), dan Bottom 4-Card Row.
 */
export const FloworaOverviewGrid = ({
  role = 'anggota',
  greetingTitle = 'Good Morning,',
  personName = 'Bu Sari',
  quote = '"Great things never come from comfort zones. Pilah sampah dari rumah hari ini."',
  dateMain = 'Tue, 24 Nov 2026',
  dateSub = 'Sesi Pos RW 04',
  tempText = '28°C',
  weatherText = 'Partly Cloudy',
  locationText = 'Sukamaju, RW 04',
  statCards = [],
  earningsConfig = {},
  productivityConfig = {},
  activityConfig = {},
  projectsConfig = {},
  quickActions = [],
  tasksList = [],
  aiAssistantConfig = {},
  trackerConfig = {},
  goalsConfig = [],
  documentsConfig = [],
  onNavigateTab,
  onTriggerAction,
}) => {
  const [selectedDay, setSelectedDay] = useState(26);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiBubbleText, setAiBubbleText] = useState(
    aiAssistantConfig.initialBubble || 'How can I help you today?'
  );

  const toggleTask = (idx) => {
    setCheckedTasks((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleAiSubmit = (e) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    const q = aiPrompt.toLowerCase();
    setAiPrompt('');
    if (q.includes('jadwal') || q.includes('sabtu')) {
      setAiBubbleText('Jadwal penimbangan Pos RW 04 aktif setiap Sabtu pukul 08:00 - 11:30 WIB.');
    } else if (q.includes('saldo') || q.includes('sembako')) {
      setAiBubbleText('Saldo buku kas terverifikasi penuh. Katalog sembako siap ditebus di meja pos.');
    } else if (q.includes('ai') || q.includes('foto')) {
      setAiBubbleText('Pastikan foto sampah terang, kering, dan skor keyakinan AI minimal 0.70.');
    } else {
      setAiBubbleText('Siap! Data operasional Bankami telah disinkronkan ke buku besar append-only.');
    }
  };

  // Calendar days array matching reference image (Aug/Nov calendar)
  const calendarDays = [
    { d: 27, muted: true },
    { d: 28, muted: true },
    { d: 29, muted: true },
    { d: 30, muted: true },
    { d: 31, muted: true },
    { d: 1, muted: false },
    { d: 2, muted: false },
    { d: 3, muted: false },
    { d: 4, muted: false },
    { d: 5, muted: false, dot: '#3b82f6' },
    { d: 6, muted: false, dot: '#22c55e' },
    { d: 7, muted: false },
    { d: 8, muted: false },
    { d: 9, muted: false },
    { d: 10, muted: false },
    { d: 11, muted: false },
    { d: 12, muted: false, dot: '#ef4444' },
    { d: 13, muted: false },
    { d: 14, muted: false },
    { d: 15, muted: false },
    { d: 16, muted: false },
    { d: 17, muted: false },
    { d: 18, muted: false },
    { d: 19, muted: false, dot: '#22c55e' },
    { d: 20, muted: false },
    { d: 21, muted: false },
    { d: 22, muted: false, dot: '#ef4444' },
    { d: 23, muted: false },
    { d: 24, muted: false },
    { d: 25, muted: false, dot: '#ef4444' },
    { d: 26, muted: false, active: true },
    { d: 27, muted: false },
    { d: 28, muted: false },
    { d: 29, muted: false },
    { d: 30, muted: false },
  ];

  const renderStatIconSvg = (type) => {
    switch (type) {
      case 'tasks':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="4" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        );
      case 'projects':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="7" height="7" x="3" y="3" rx="1.5" />
            <rect width="7" height="7" x="14" y="3" rx="1.5" />
            <rect width="7" height="7" x="14" y="14" rx="1.5" />
            <rect width="7" height="7" x="3" y="14" rx="1.5" />
          </svg>
        );
      case 'meetings':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4" />
            <path d="m16.2 7.8 2.9-2.9" />
            <circle cx="12" cy="14" r="8" />
            <path d="M12 10v4l2.5 1.5" />
          </svg>
        );
      case 'hours':
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
    }
  };

  return (
    <>
      {/* TOP SPLIT: CENTER MAIN WORKSPACE + RIGHT COLUMN */}
      <div className="flw-top-split">
        {/* LEFT / CENTER COLUMN */}
        <div className="flw-center-col">
          {/* 1. HERO WELCOME CARD + 4 HORIZONTAL STAT PILLS */}
          <section className="flw-hero-card">
            <div className="flw-hero-banner">
              <div className="flw-hero-left">
                <div className="flw-hero-portrait">
                  <HeroPersonaPortrait role={role} />
                </div>
                <div className="flw-hero-greeting">
                  <div className="flw-hero-hello">{greetingTitle}</div>
                  <div className="flw-hero-name">
                    <span>{personName}</span>
                    {/* Warm Sun SVG */}
                    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="7" fill="#fbbf24" />
                      <path
                        d="M14 2V4.5M14 23.5V26M2 14H4.5M23.5 14H26M5.5 5.5L7.3 7.3M20.7 20.7L22.5 22.5M22.5 5.5L20.7 7.3M7.3 20.7L5.5 22.5"
                        stroke="#f59e0b"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="flw-hero-quote">{quote}</div>
                </div>
              </div>

              {/* Hero Right: Date & Frosted Weather Card */}
              <div className="flw-hero-right">
                <div className="flw-date-pill">
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 9,
                      backgroundColor: 'rgba(255,255,255,0.75)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#1e3a29',
                    }}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#18261d' }}>{dateMain}</div>
                    <div style={{ fontSize: 11, color: '#5c6e62' }}>{dateSub}</div>
                  </div>
                </div>

                <div className="flw-weather-box">
                  <SunCloudWeatherSvg />
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 800, color: '#142018', lineHeight: 1.1 }}>
                      {tempText}
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#495a4f' }}>{weatherText}</div>
                    <div style={{ fontSize: 10, color: '#64776b', display: 'flex', alignItems: 'center', gap: 3, marginTop: 1 }}>
                      <span style={{ color: '#3b82f6' }}>●</span> {locationText}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Horizontal Stat Cards inside Hero */}
            <div className="flw-stat-row">
              {statCards.map((st, i) => (
                <div
                  key={i}
                  className={`flw-stat-pill ${st.themeClass}`}
                  onClick={() => st.targetTab && onNavigateTab && onNavigateTab(st.targetTab)}
                  style={{ cursor: st.targetTab ? 'pointer' : 'default' }}
                >
                  <div className="flw-stat-icon" style={{ backgroundColor: st.iconBg }}>
                    {renderStatIconSvg(st.iconType)}
                  </div>
                  <div>
                    <div className="flw-stat-label">{st.label}</div>
                    <div className="flw-stat-val">{st.value}</div>
                    <div className="flw-stat-sub" style={{ color: st.subColor }}>
                      {st.subText}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. MID 3-COLUMN ROW (EARNINGS AREA CHART, PRODUCTIVITY DONUT, TEAM ACTIVITY) */}
          <div className="flw-mid-row">
            {/* Card 1: This Month Earnings / Tonase Chart */}
            <section className="flw-card">
              <div className="flw-card-header" style={{ marginBottom: 8 }}>
                <h2 className="flw-card-title">
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: '#e2f5ea',
                      color: '#207845',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <line x1="12" x2="12" y1="2" y2="22" />
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </span>
                  <span>{earningsConfig.title || 'This Month Earnings'}</span>
                </h2>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#76857b" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#111c15', letterSpacing: '-0.03em' }}>
                  {earningsConfig.amount || 'Rp 44.400'}
                </div>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#21834b' }}>
                    {earningsConfig.trend || '↑ 12%'}
                  </span>
                  <div style={{ fontSize: 10.5, color: '#7d8c82' }}>
                    {earningsConfig.trendSub || 'vs. last month'}
                  </div>
                </div>
              </div>

              {/* Area Chart with Y-axis & Callout */}
              <div style={{ display: 'flex', gap: 8, alignItems: 'stretch', height: 118 }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    fontSize: 10,
                    color: '#8e9c92',
                    paddingBottom: 16,
                  }}
                >
                  {(earningsConfig.yLabels || ['4k', '3k', '2k', '1k', '0']).map((yl, idx) => (
                    <span key={idx}>{yl}</span>
                  ))}
                </div>

                <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, position: 'relative' }}>
                    <svg width="100%" height="100%" viewBox="0 0 240 95" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="flwChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#268f52" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#268f52" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Horizontal grid lines */}
                      <line x1="0" y1="15" x2="240" y2="15" stroke="#eff4f0" strokeDasharray="3 3" />
                      <line x1="0" y1="40" x2="240" y2="40" stroke="#eff4f0" strokeDasharray="3 3" />
                      <line x1="0" y1="65" x2="240" y2="65" stroke="#eff4f0" strokeDasharray="3 3" />
                      <line x1="0" y1="90" x2="240" y2="90" stroke="#eff4f0" />
                      {/* Area & Curve */}
                      <path
                        d="M0,78 C25,74 35,58 55,63 C75,68 95,46 115,52 C135,58 150,35 178,34 C200,33 218,16 240,24 L240,92 L0,92 Z"
                        fill="url(#flwChartGrad)"
                      />
                      <path
                        d="M0,78 C25,74 35,58 55,63 C75,68 95,46 115,52 C135,58 150,35 178,34 C200,33 218,16 240,24"
                        fill="none"
                        stroke="#25854d"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      {/* Vertical dashed indicator */}
                      <line x1="178" y1="34" x2="178" y2="92" stroke="#1e5e38" strokeWidth="1.2" strokeDasharray="2 2" />
                      <circle cx="178" cy="34" r="4.5" fill="#ffffff" stroke="#207845" strokeWidth="2.5" />
                    </svg>

                    {/* Floating Callout Pill */}
                    <div
                      style={{
                        position: 'absolute',
                        left: '64%',
                        top: 2,
                        backgroundColor: '#1a4f30',
                        color: '#ffffff',
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: 7,
                        boxShadow: '0 4px 10px rgba(26, 79, 48, 0.25)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {earningsConfig.callout || '14.8 kg'}
                    </div>
                  </div>

                  {/* X-Axis */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 10,
                      color: '#8e9c92',
                      paddingTop: 4,
                    }}
                  >
                    <span>1</span>
                    <span>7</span>
                    <span>14</span>
                    <span>21</span>
                    <span>28</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Card 2: Productivity / Multi-Color Donut */}
            <section className="flw-card">
              <div className="flw-card-header" style={{ marginBottom: 10 }}>
                <h2 className="flw-card-title">
                  <span style={{ color: '#21834b', display: 'flex' }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </span>
                  <span>{productivityConfig.title || 'Productivity'}</span>
                </h2>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ textAlign: 'center' }}>
                  {/* 4-Color Segmented Donut SVG */}
                  <div style={{ position: 'relative', width: 112, height: 112, margin: '0 auto' }}>
                    <svg width="112" height="112" viewBox="0 0 42 42">
                      <circle cx="21" cy="21" r="15.915" fill="none" stroke="#e9eff2" strokeWidth="4.5" />
                      {/* Green Segment */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#249758"
                        strokeWidth="4.5"
                        strokeDasharray="44 56"
                        strokeDashoffset="25"
                        strokeLinecap="round"
                      />
                      {/* Blue Segment */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="4.5"
                        strokeDasharray="22 78"
                        strokeDashoffset="-21"
                        strokeLinecap="round"
                      />
                      {/* Purple Segment */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth="4.5"
                        strokeDasharray="14 86"
                        strokeDashoffset="-45"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 21,
                        fontWeight: 800,
                        color: '#141e18',
                      }}
                    >
                      {productivityConfig.percentage || '78%'}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#248f52', marginTop: 8 }}>
                    {productivityConfig.footerNote || '+8% than last week'}
                  </div>
                </div>

                {/* Right Legend */}
                <div style={{ display: 'grid', gap: 8, flex: 1 }}>
                  {(productivityConfig.segments || []).map((seg, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 7 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: seg.color,
                          marginTop: 4,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 600, color: '#26332b', lineHeight: 1.2 }}>
                          {seg.label}
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#617066' }}>{seg.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Card 3: Team Activity */}
            <section className="flw-card">
              <div className="flw-card-header" style={{ marginBottom: 10 }}>
                <h2 className="flw-card-title">
                  <span style={{ color: '#21834b', display: 'flex' }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <span>{activityConfig.title || 'Team Activity'}</span>
                </h2>
                <button
                  type="button"
                  className="flw-view-all"
                  onClick={() => activityConfig.targetTab && onNavigateTab && onNavigateTab(activityConfig.targetTab)}
                >
                  View all →
                </button>
              </div>

              {/* Overlapping Avatar Stack */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
                {[
                  { i: 'BS', bg: '#277947' },
                  { i: 'PD', bg: '#2563eb' },
                  { i: 'PR', bg: '#7c3aed' },
                  { i: 'MJ', bg: '#d97706' },
                  { i: 'ID', bg: '#db2777' },
                ].map((av, idx) => (
                  <div key={idx} style={{ marginLeft: idx === 0 ? 0 : -8 }}>
                    <AvatarCircle initials={av.i} bg={av.bg} size={28} />
                  </div>
                ))}
                <div
                  style={{
                    marginLeft: 6,
                    padding: '3px 7px',
                    borderRadius: 9999,
                    backgroundColor: '#eff5f1',
                    color: '#495a4f',
                    fontSize: 10.5,
                    fontWeight: 700,
                  }}
                >
                  +3
                </div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#5c6b61', marginBottom: 10 }}>
                {activityConfig.onlineLabel || '6 warga aktif di pos'}
              </div>

              {/* 3 Activity Rows */}
              <div style={{ display: 'grid', gap: 9 }}>
                {(activityConfig.items || []).map((act, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <AvatarCircle initials={act.initials} bg={act.bg} size={28} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: 11.5,
                          color: '#26332b',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        <strong>{act.actor}</strong> {act.action}{' '}
                        <span style={{ color: '#21834b', fontWeight: 600 }}>{act.target}</span>
                      </div>
                      <div style={{ fontSize: 10, color: '#87968c' }}>{act.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 3. LOWER 2-COLUMN ROW (RECENT PROJECTS + QUICK ACTIONS) */}
          <div className="flw-lower-row">
            {/* Recent Projects (4 Vertical Cards) */}
            <section className="flw-card">
              <div className="flw-card-header">
                <h2 className="flw-card-title">
                  <span style={{ color: '#21834b', display: 'flex' }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
                    </svg>
                  </span>
                  <span>{projectsConfig.title || 'Recent Projects'}</span>
                </h2>
                <button
                  type="button"
                  className="flw-view-all"
                  onClick={() => projectsConfig.targetTab && onNavigateTab && onNavigateTab(projectsConfig.targetTab)}
                >
                  View all →
                </button>
              </div>

              <div className="flw-projects-grid">
                {(projectsConfig.items || []).map((proj, idx) => (
                  <div
                    key={idx}
                    className="flw-project-card"
                    onClick={() => proj.targetTab && onNavigateTab && onNavigateTab(proj.targetTab)}
                    style={{ cursor: proj.targetTab ? 'pointer' : 'default' }}
                  >
                    <div>
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 11,
                          backgroundColor: proj.iconBg,
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: 10,
                          boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                        }}
                      >
                        {proj.iconSvg}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#16221a', lineHeight: 1.2 }}>
                        {proj.name}
                      </div>
                      <div style={{ fontSize: 10.5, color: '#738278', marginTop: 2 }}>{proj.subtitle}</div>
                    </div>

                    <div>
                      {/* Progress bar + % */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                        <div
                          style={{
                            flex: 1,
                            height: 5,
                            backgroundColor: '#e2ebe5',
                            borderRadius: 9999,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${proj.progress}%`,
                              height: '100%',
                              backgroundColor: proj.barColor || '#249758',
                              borderRadius: 9999,
                            }}
                          />
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#526157' }}>{proj.progress}%</span>
                      </div>

                      {/* Mini Avatars + Due date */}
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                        <AvatarCircle initials="BS" bg="#277947" size={18} />
                        <div style={{ marginLeft: -5 }}>
                          <AvatarCircle initials="PD" bg="#2563eb" size={18} />
                        </div>
                        <div style={{ marginLeft: -5 }}>
                          <AvatarCircle initials="PR" bg="#d97706" size={18} />
                        </div>
                      </div>
                      <div style={{ fontSize: 10, color: '#78877d', fontWeight: 500 }}>{proj.dueText}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Actions (2x3 Squircle Grid) */}
            <section className="flw-card">
              <div className="flw-card-header">
                <h2 className="flw-card-title">
                  <span style={{ color: '#21834b', display: 'flex' }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="6" />
                      <circle cx="12" cy="12" r="2" />
                    </svg>
                  </span>
                  <span>Quick Actions</span>
                </h2>
              </div>

              <div className="flw-quick-grid">
                {quickActions.map((qa, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="flw-quick-tile"
                    style={{ backgroundColor: qa.tileBg, borderColor: qa.borderColor }}
                    onClick={() => {
                      if (qa.actionKey && onTriggerAction) {
                        onTriggerAction(qa.actionKey);
                      } else if (qa.targetTab && onNavigateTab) {
                        onNavigateTab(qa.targetTab);
                      }
                    }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 11,
                        backgroundColor: qa.iconBg,
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                      }}
                    >
                      {qa.iconSvg}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#222f26' }}>{qa.label}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* RIGHT SIDEBAR COLUMN (CALENDAR + UPCOMING TASKS + FLOWORA AI) */}
        <div className="flw-right-col">
          {/* 1. Calendar Card */}
          <section className="flw-card" style={{ padding: '12px 15px' }}>
            <div className="flw-card-header" style={{ marginBottom: 6 }}>
              <h2 className="flw-card-title">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1e2b22" strokeWidth="2.2">
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                <span>Calendar</span>
              </h2>
              <button
                type="button"
                className="flw-view-all"
                onClick={() => onNavigateTab && onNavigateTab('deposits')}
              >
                View all →
              </button>
            </div>

            {/* Month Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 6,
                fontSize: 12,
                fontWeight: 700,
                color: '#1b2820',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ color: '#849288', cursor: 'pointer' }}>&lt;</span> November 2026
              </span>
              <span style={{ display: 'flex', gap: 10, color: '#849288', cursor: 'pointer' }}>
                <span>&lt;</span>
                <span>&gt;</span>
              </span>
            </div>

            {/* Calendar Grid */}
            <div className="flw-cal-grid">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((dn) => (
                <div key={dn} className="flw-cal-dayname">
                  {dn}
                </div>
              ))}
              {calendarDays.map((cell, idx) => {
                const isSelected = !cell.muted && cell.d === selectedDay;
                return (
                  <div
                    key={idx}
                    onClick={() => !cell.muted && setSelectedDay(cell.d)}
                    className={`flw-cal-cell ${cell.muted ? 'is-muted' : ''} ${isSelected ? 'is-active' : ''}`}
                  >
                    <span>{cell.d}</span>
                    {cell.dot && !isSelected && (
                      <span className="flw-cal-dot" style={{ backgroundColor: cell.dot }} />
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. Upcoming Tasks Card */}
          <section className="flw-card" style={{ padding: '12px 15px' }}>
            <div className="flw-card-header" style={{ marginBottom: 8 }}>
              <h2 className="flw-card-title">
                <span style={{ color: '#21834b', display: 'flex' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <rect width="18" height="18" x="3" y="4" rx="3" />
                  </svg>
                </span>
                <span>Upcoming Tasks</span>
              </h2>
              <button
                type="button"
                className="flw-view-all"
                onClick={() => onNavigateTab && onNavigateTab(tasksList[0]?.targetTab || 'deposits')}
              >
                View all →
              </button>
            </div>

            <div style={{ display: 'grid', gap: 7 }}>
              {tasksList.map((tsk, idx) => {
                const isDone = !!checkedTasks[idx];
                const badgeStyle =
                  tsk.priority === 'High'
                    ? { bg: '#fee2e2', color: '#dc2626' }
                    : tsk.priority === 'Medium'
                    ? { bg: '#fef3c7', color: '#d97706' }
                    : { bg: '#dcfce7', color: '#16a34a' };

                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      paddingBottom: idx < tasksList.length - 1 ? 6 : 0,
                      borderBottom: idx < tasksList.length - 1 ? '1px solid #f0f5f2' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, minWidth: 0 }}>
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleTask(idx)}
                        style={{ marginTop: 2, accentColor: '#237443', width: 13.5, height: 13.5 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontSize: 11.5,
                              fontWeight: 600,
                              color: isDone ? '#94a39a' : '#1b2820',
                              textDecoration: isDone ? 'line-through' : 'none',
                            }}
                          >
                            {tsk.title}
                          </span>
                          <span
                            style={{
                              fontSize: 9,
                              fontWeight: 700,
                              padding: '1px 5px',
                              borderRadius: 5,
                              backgroundColor: badgeStyle.bg,
                              color: badgeStyle.color,
                            }}
                          >
                            {tsk.priority}
                          </span>
                        </div>
                        <div style={{ fontSize: 10, color: '#85948a', marginTop: 1 }}>{tsk.time}</div>
                      </div>
                    </div>

                    <AvatarCircle initials={tsk.initials || 'BS'} bg={tsk.avatarBg || '#277947'} size={21} />
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Flowora AI / Bankami AI Dark Card */}
          <section
            style={{
              background: 'linear-gradient(135deg, #0f291e 0%, #194432 58%, #0e241b 100%)',
              borderRadius: 18,
              padding: '14px 15px 12px',
              color: '#ffffff',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 8px 22px rgba(15, 41, 30, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 10,
              flex: 1,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 8,
                      backgroundColor: 'rgba(66, 184, 107, 0.22)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#52e087',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
                    </svg>
                  </span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                      Bankami AI
                    </div>
                    <div style={{ fontSize: 10.5, color: '#a5c4b3' }}>Your smart assistant</div>
                  </div>
                </div>

                {/* Speech Bubble */}
                <div
                  style={{
                    marginTop: 12,
                    backgroundColor: 'rgba(255, 255, 255, 0.13)',
                    backdropFilter: 'blur(6px)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    borderRadius: 12,
                    padding: '7px 11px',
                    fontSize: 11.5,
                    color: '#eef7f2',
                    lineHeight: 1.35,
                  }}
                >
                  {aiBubbleText}
                </div>
              </div>

              {/* 3D Robot Mascot SVG */}
              <div style={{ flexShrink: 0, marginRight: -4, marginTop: -4 }}>
                <RobotAssistantSvg />
              </div>
            </div>

            {/* White Pill Input Bar */}
            <form
              onSubmit={handleAiSubmit}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 9999,
                padding: '4px 5px 4px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <input
                type="text"
                placeholder="Ask anything..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontSize: 12,
                  color: '#1b2820',
                  flex: 1,
                }}
              />
              <button
                type="submit"
                aria-label="Kirim Pertanyaan AI"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: '#237946',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <line x1="22" x2="11" y1="2" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </section>
        </div>
      </div>

      {/* BOTTOM FULL-WIDTH 4-CARD ROW */}
      <div className="flw-bottom-row">
        {/* 1. Time Tracker / Sesi Pos Tracker */}
        <section className="flw-card" style={{ padding: '16px 18px' }}>
          <div className="flw-card-header" style={{ marginBottom: 10 }}>
            <h2 className="flw-card-title">
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  backgroundColor: '#e2f5ea',
                  color: '#207845',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <span>{trackerConfig.title || 'Time Tracker'}</span>
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ fontSize: 25, fontWeight: 800, color: '#141e18', letterSpacing: '-0.03em' }}>
                {trackerConfig.mainValue || '6h 32m'}
              </div>
              <div style={{ fontSize: 11, color: '#6b7a70', marginBottom: 10 }}>
                {trackerConfig.subLabel || 'Today'}
              </div>
              <div
                style={{
                  width: 96,
                  height: 7,
                  backgroundColor: '#e4ede7',
                  borderRadius: 9999,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: '72%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #249758 0%, #3b82f6 100%)',
                    borderRadius: 9999,
                  }}
                />
              </div>
            </div>

            <div style={{ flex: 1, display: 'grid', gap: 6, fontSize: 11.5 }}>
              {(trackerConfig.rows || []).map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#334238', fontWeight: 500 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: r.color }} />
                    {r.label}
                  </span>
                  <span style={{ color: '#6e7d73' }}>{r.duration}</span>
                  <strong style={{ color: '#2b3a30' }}>{r.pct}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Goals Card */}
        <section className="flw-card" style={{ padding: '16px 18px' }}>
          <div className="flw-card-header" style={{ marginBottom: 10 }}>
            <h2 className="flw-card-title">
              <span style={{ color: '#21834b', display: 'flex' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </span>
              <span>Goals</span>
            </h2>
            <button
              type="button"
              className="flw-view-all"
              onClick={() => onNavigateTab && onNavigateTab(goalsConfig[0]?.targetTab || 'rewards')}
            >
              View all →
            </button>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {goalsConfig.map((gl, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: gl.badgeBg,
                    color: gl.badgeColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {gl.iconSvg}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                    <span
                      style={{
                        fontWeight: 600,
                        color: '#202d24',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {gl.title}
                    </span>
                    <span style={{ fontWeight: 700, color: '#617066' }}>{gl.progress}%</span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 5,
                      backgroundColor: '#e7efe9',
                      borderRadius: 9999,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${gl.progress}%`,
                        height: '100%',
                        backgroundColor: '#258f53',
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Documents Card */}
        <section className="flw-card" style={{ padding: '16px 18px' }}>
          <div className="flw-card-header" style={{ marginBottom: 10 }}>
            <h2 className="flw-card-title">
              <span style={{ color: '#21834b', display: 'flex' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
                </svg>
              </span>
              <span>Documents</span>
            </h2>
            <button
              type="button"
              className="flw-view-all"
              onClick={() => onNavigateTab && onNavigateTab(documentsConfig[0]?.targetTab || 'ledger')}
            >
              View all →
            </button>
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            {documentsConfig.map((doc, idx) => (
              <div
                key={idx}
                onClick={() => doc.onClick && doc.onClick()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 7,
                    backgroundColor: doc.extBg,
                    color: '#ffffff',
                    fontSize: 9,
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {doc.ext}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: '#1e2b22',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {doc.name}
                  </div>
                  <div style={{ fontSize: 10, color: '#87968c' }}>{doc.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Botanical Quote Card */}
        <section
          style={{
            background: 'linear-gradient(135deg, #dcece2 0%, #c8dfd0 100%)',
            borderRadius: 20,
            border: '1px solid #bfd8c8',
            padding: '16px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontStyle: 'italic',
                fontSize: 19,
                fontWeight: 700,
                color: '#173623',
                lineHeight: 1.22,
              }}
            >
              Better
              <br />+ Ideas
              <br />
              Bigger
              <br />
              Dreams ♡
            </div>
          </div>
          <div style={{ position: 'relative', zIndex: 1, marginRight: -8, marginBottom: -8 }}>
            <BotanicalLeafArtSvg />
          </div>
        </section>
      </div>
    </>
  );
};

export default FloworaOverviewGrid;

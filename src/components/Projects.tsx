'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ExternalLink, MessageSquare, Trophy, ShieldAlert, Laptop, Users, BarChart3, Radio, Lock, Play, Pause, Clock, Mic, ShoppingCart, CreditCard, Wallet, Coins, TrendingUp, BookOpen, Search, ShoppingBag, Smartphone, Globe } from 'lucide-react';

// Define categories
type Category = 'all' | 'mobile' | 'web';

const projectsData = [
  {
    id: 'gilli-fm',
    category: 'mobile',
    title: 'Gilli FM',
    subtitle: 'Streaming Application',
    description: 'A comprehensive radio streaming application featuring live radio playback, dynamic show schedules, RJ profiles, community features, and optimized audio streaming with background playback support.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Audio Streaming', 'Redux'],
    playStore: 'https://play.google.com/store/apps/details?id=com.botagentica.radioradioapp&pcampaignid=web_share',
    appStore: 'https://apps.apple.com/in/app/gillifm/id6755385389',
    type: 'mobile',
  },
  {
    id: 'karma-league',
    category: 'mobile',
    title: 'Karma League',
    subtitle: 'Featured Mobile App',
    description: 'A premium, gamified gaming tournament platform built with React Native. Features real-time match room chat channels, active leaderboard standings, and community feed updates with high-performance gesture physics.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'WebSockets', 'Reanimated'],
    playStore: 'https://play.google.com/store/apps/details?id=com.karmaleague.iamversemobileapp&pcampaignid=web_share',
    appStore: 'https://apps.apple.com/us/app/karma-league/id6742407217',
    type: 'featured-mobile',
  },
  {
    id: 'saras-pos',
    category: 'mobile',
    title: 'POS',
    description: 'A point-of-sale app for managing products, orders, and payments in one place, with live sales tracking, inventory updates, and quick billing workflows for retail teams.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Payments', 'Inventory'],
    type: 'mobile',
  },
  {
    id: 'abcdefi',
    category: 'mobile',
    title: 'ABCDeFi',
    description: 'A blockchain-focused app for exploring wallets, tokens, and on-chain activity through a clean dashboard with portfolio insights and transaction monitoring.',
    technologies: ['React Native', 'Web3', 'TypeScript', 'Wallet Integration', 'Analytics'],
    type: 'mobile',
  },
  {
    id: 'pustaka-nasional',
    category: 'web',
    title: 'PUSTAKA NASIONAL',
    description: 'A bookshop platform available as both a website and a mobile app, with catalog browsing, search, book details, cart, and order management for readers across web and mobile.',
    technologies: ['Next.js', 'React Native', 'TypeScript', 'REST APIs', 'Payments'],
    type: 'web-app',
  },
  {
    id: 'admin-dashboard',
    category: 'web',
    title: 'Admin Dashboard CMS',
    subtitle: 'Featured Web Application',
    description: 'A luxury, Vercel-inspired SaaS content management console and analytics portal. Features live stats tracking, interactive SVG charts, chat room moderation panels, and security privilege configurations.',
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'Tremor/Charts', 'Framer Motion'],
    github: 'https://github.com',
    demo: 'https://github.com',
    type: 'featured-web',
  },
];

export default function Projects() {
  const containerRef = useRef(null);
  const dashboardCardRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [dashTilt, setDashTilt] = useState({ x: 0, y: 0 });

  const isInView = useInView(containerRef, { once: true, margin: '-10% 0px' });

  // 3D Tilt calculation for Web Dashboard CMS mockup
  const handleDashMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dashboardCardRef.current) return;
    const rect = dashboardCardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    const rotateX = -(mouseY / (height / 2)) * 6; // Max 6 degrees
    const rotateY = (mouseX / (width / 2)) * 6;
    
    setDashTilt({ x: rotateX, y: rotateY });
  };

  const handleDashMouseLeave = () => {
    setDashTilt({ x: 0, y: 0 });
  };

  const filteredProjects = projectsData.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const featuredMobile = projectsData.find((p) => p.id === 'karma-league')!;
  const featuredWeb = projectsData.find((p) => p.id === 'admin-dashboard')!;
  const sarasPos = projectsData.find((p) => p.id === 'saras-pos')!;
  const abcdefi = projectsData.find((p) => p.id === 'abcdefi')!;
  const pustakaNasional = projectsData.find((p) => p.id === 'pustaka-nasional')!;

  return (
    <section 
      id="projects" 
      ref={containerRef}
      className="py-24 px-6 md:px-12 relative flex flex-col items-center justify-center overflow-hidden border-t border-white/5 bg-zinc-950/30"
    >
      {/* Background decorations */}
      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-0 top-1/4 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-5xl z-10">
        
        {/* Section title */}
        <div className="text-center mb-16 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">ashboard</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-sans">Featured Work</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Dynamic Category Filter pills */}
        <div className="flex justify-center items-center gap-2 mb-16">
          {(['all', 'mobile', 'web'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
                activeCategory === cat ? 'text-black font-semibold' : 'text-zinc-400 hover:text-white border border-white/5 bg-white/[0.02]'
              }`}
            >
              {activeCategory === cat && (
                <motion.span 
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-white rounded-full z-0 shadow-lg"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10">{cat === 'all' ? 'All Work' : cat === 'mobile' ? 'Mobile Apps' : 'Web Dashboards'}</span>
            </button>
          ))}
        </div>

        {/* Category Showcases Container */}
        <div className="space-y-24">

          {/* SHOWCASE 1: Gilli FM (Mobile Showcase) */}
          {(activeCategory === 'all' || activeCategory === 'mobile') && (
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Details */}
              <div className="col-span-1 lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono text-red-500 uppercase tracking-wider">Streaming Application</span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">Gilli FM</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  A comprehensive radio streaming application featuring live radio playback, dynamic show schedules, RJ profiles, community features, and optimized audio streaming with background playback support.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['React Native', 'Expo', 'TypeScript', 'Audio Streaming', 'Redux'].map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={projectsData.find(p => p.id === 'gilli-fm')?.playStore}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <span>Play Store</span>
                  </a>
                  <a
                    href={projectsData.find(p => p.id === 'gilli-fm')?.appStore}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                    </svg>
                    <span>App Store</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Dynamic Overlapping Phone Screen Stack */}
              <div className="col-span-1 lg:col-span-6 flex justify-center items-center h-[320px] relative mt-8 lg:mt-0 select-none">

                {/* Live Radio Player Card */}
                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[5%] md:left-[15%] top-0 w-[190px] h-[260px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '-6deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><Radio size={11} className="text-red-400" /> Live Radio</span>
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center py-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-3">
                      <Radio size={32} className="text-white" />
                    </div>
                    <p className="text-[10px] font-bold text-white">Gilli FM 98.3</p>
                    <p className="text-[8px] text-zinc-400 mt-1">Now Playing</p>
                    <div className="flex items-center gap-2 mt-3">
                      <Play size={14} className="text-white" />
                      <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-red-500 rounded-full" />
                      </div>
                      <span className="text-[7px] text-zinc-400">3:45</span>
                    </div>
                  </div>
                  <div className="text-center text-[7px] text-zinc-500">Live • 12.5K listeners</div>
                </motion.div>

                {/* Show Schedule Card (Centered & Highlighted) */}
                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[30%] md:left-[38%] top-[-20px] w-[200px] h-[280px] rounded-2xl bg-zinc-900/90 border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.9)] p-4 flex flex-col justify-between z-10"
                  style={{ rotate: '2deg' }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><Clock size={11} className="text-blue-400" /> Schedule</span>
                    <span className="text-[8px] text-zinc-500">Today</span>
                  </div>
                  <div className="space-y-2 py-3 flex-1">
                    {[
                      { time: '09:00', show: 'Morning Vibes', dj: 'RJ Sarah' },
                      { time: '12:00', show: 'Lunch Hits', dj: 'RJ Mike' },
                      { time: '15:00', show: 'Afternoon Flow', dj: 'RJ Emma' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] border border-white/5">
                        <span className="text-[8px] font-mono text-blue-400">{item.time}</span>
                        <div className="flex-1">
                          <p className="text-[8px] text-white font-medium">{item.show}</p>
                          <p className="text-[7px] text-zinc-500">{item.dj}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-[7px] text-zinc-500 tracking-wider">View full schedule</div>
                </motion.div>

                {/* RJ Profile Card */}
                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute right-[5%] md:right-[15%] top-[10px] w-[190px] h-[260px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '8deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><Mic size={11} className="text-purple-400" /> RJ Profile</span>
                  </div>
                  <div className="flex-1 py-3 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-2">
                      <Mic size={20} className="text-white" />
                    </div>
                    <p className="text-[10px] font-bold text-white">RJ Sarah</p>
                    <p className="text-[8px] text-zinc-400 mb-2">Morning Show Host</p>
                    <div className="flex gap-1">
                      <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-[7px] text-purple-300">Pop</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-[7px] text-blue-300">Hits</span>
                    </div>
                    <div className="mt-3 w-full">
                      <div className="flex justify-between text-[7px] text-zinc-500 mb-1">
                        <span>Followers</span>
                        <span>8.2K</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full">
                        <div className="w-3/4 h-full bg-purple-500 rounded-full" />
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>
            </motion.div>
          )}

          {/* SHOWCASE 2: Karma League (Mobile Showcase) */}
          {(activeCategory === 'all' || activeCategory === 'mobile') && (
            <motion.div 
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Details */}
              <div className="col-span-1 lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono text-blue-500 uppercase tracking-wider">{featuredMobile.subtitle}</span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">{featuredMobile.title}</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  {featuredMobile.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {featuredMobile.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <a 
                    href={featuredMobile.playStore} 
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <span>Play Store</span>
                  </a>
                  <a 
                    href={featuredMobile.appStore} 
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                    </svg>
                    <span>App Store</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Dynamic Overlapping Phone Screen Stack */}
              <div className="col-span-1 lg:col-span-6 flex justify-center items-center h-[320px] relative mt-8 lg:mt-0 select-none">
                
                {/* Chat Module Card */}
                <motion.div 
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[5%] md:left-[15%] top-0 w-[190px] h-[260px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '-6deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><MessageSquare size={11} className="text-blue-400" /> Match Chat</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  </div>
                  <div className="space-y-2 py-3 flex-1 flex flex-col justify-end font-sans">
                    <div className="bg-white/5 border border-white/5 rounded-xl p-1.5 text-[8px] max-w-[90%]">
                      <p className="text-[7px] text-zinc-500 mb-0.5">@ash</p>
                      <p className="text-zinc-200">Got 24 kills in round 3! 🔥</p>
                    </div>
                    <div className="bg-blue-600 rounded-xl p-1.5 text-[8px] max-w-[90%] self-end">
                      <p className="text-white">Sick! MVP score confirmed.</p>
                    </div>
                  </div>
                  <div className="h-6 bg-zinc-900 border border-white/5 rounded-lg px-2 flex items-center text-[7px] text-zinc-500">Send message...</div>
                </motion.div>

                {/* Leaderboard Module Card (Centered & Highlighted) */}
                <motion.div 
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[30%] md:left-[38%] top-[-20px] w-[200px] h-[280px] rounded-2xl bg-zinc-900/90 border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.9)] p-4 flex flex-col justify-between z-10"
                  style={{ rotate: '2deg' }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><Trophy size={11} className="text-yellow-400" /> Standings</span>
                    <span className="text-[8px] text-zinc-500">Live</span>
                  </div>
                  <div className="space-y-1.5 py-3 flex-1">
                    {[
                      { rank: 1, name: 'Anu Prakash', xp: '24,500' },
                      { rank: 2, name: 'Siddharth M', xp: '22,100' },
                      { rank: 3, name: 'Vikram S', xp: '19,800' },
                    ].map((user) => (
                      <div key={user.rank} className="flex items-center justify-between p-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[8px]">
                        <span className="font-bold text-zinc-400">#{user.rank}</span>
                        <span className="text-zinc-200 font-medium truncate max-w-[65px]">{user.name}</span>
                        <span className="font-mono text-zinc-400">{user.xp} XP</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-[7px] text-zinc-500 tracking-wider">Swipe for full scoreboard</div>
                </motion.div>

                {/* Community Posts Module Card */}
                <motion.div 
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute right-[5%] md:right-[15%] top-[10px] w-[190px] h-[260px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '8deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><ShieldAlert size={11} className="text-purple-400" /> Community</span>
                  </div>
                  <div className="flex-1 py-3 space-y-2">
                    <div className="flex items-center gap-1">
                      <div className="w-4.5 h-4.5 rounded-full bg-indigo-500" />
                      <span className="text-[7.5px] font-bold text-zinc-200">@sprint_dev</span>
                    </div>
                    <p className="text-[8px] text-zinc-400 leading-normal">
                      Deployed standard Reanimated 3 transitions. Super solid performance!
                    </p>
                    <div className="w-full h-12 rounded bg-zinc-900 border border-white/5 flex items-center justify-center text-[7px] text-zinc-600 font-mono">
                      PREVIEW
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SHOWCASE 2: Admin Dashboard CMS (Web Showcase) */}
          {(activeCategory === 'all' || activeCategory === 'web') && (
            <motion.div 
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8"
            >
              {/* Left Column: Desktop Laptop Mockup with 3D Hover tilt */}
              <div className="col-span-1 lg:col-span-7 order-last lg:order-first flex justify-center items-center">
                <motion.div
                  ref={dashboardCardRef}
                  onMouseMove={handleDashMouseMove}
                  onMouseLeave={handleDashMouseLeave}
                  animate={{ rotateX: dashTilt.x, rotateY: dashTilt.y }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full max-w-[500px] h-[290px] md:h-[310px] rounded-2xl bg-zinc-950 border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden cursor-default select-none"
                >
                  {/* Laptop screen reflective shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/3 via-transparent to-transparent pointer-events-none z-30" />

                  {/* Browser Bar */}
                  <div className="h-7 border-b border-white/8 bg-zinc-900/60 px-4 flex items-center gap-1.5 z-20 relative">
                    <div className="w-2 h-2 rounded-full bg-red-500/80" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                    <div className="w-2 h-2 rounded-full bg-green-500/80" />
                    <div className="mx-auto bg-black/45 border border-white/5 rounded-md px-10 py-0.5 text-[8px] text-zinc-400 font-mono">
                      cms.karmaleague.com
                    </div>
                  </div>

                  {/* Mock Dashboard CMS layout */}
                  <div className="flex h-[calc(100%-28px)] text-[9.5px]">
                    {/* Sidebar */}
                    <div className="w-28 border-r border-white/5 bg-zinc-900/40 p-2.5 space-y-3 shrink-0">
                      <div className="font-bold text-[9px] text-white flex items-center gap-1.5">
                        <Laptop size={11} className="text-blue-500" /> Karma Admin
                      </div>
                      <div className="space-y-1">
                        <div className="px-2 py-1 bg-white/5 rounded-md text-white font-medium flex items-center gap-1.5">
                          <BarChart3 size={10} className="text-blue-400" /> Analytics
                        </div>
                        <div className="px-2 py-1 text-zinc-400 hover:text-white flex items-center gap-1.5">
                          <Users size={10} /> Users
                        </div>
                        <div className="px-2 py-1 text-zinc-400 hover:text-white flex items-center gap-1.5">
                          <Radio size={10} /> Live Channels
                        </div>
                        <div className="px-2 py-1 text-zinc-400 hover:text-white flex items-center gap-1.5">
                          <Lock size={10} /> Security
                        </div>
                      </div>
                    </div>

                    {/* Dashboard Contents */}
                    <div className="flex-1 p-3.5 space-y-3 overflow-hidden bg-black/20">
                      {/* Metric blocks */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-left">
                          <p className="text-[7.5px] text-zinc-500 uppercase font-bold tracking-wider">Total Users</p>
                          <p className="text-xs font-bold text-white font-mono mt-0.5">14,250</p>
                        </div>
                        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-left">
                          <p className="text-[7.5px] text-zinc-500 uppercase font-bold tracking-wider">Revenue</p>
                          <p className="text-xs font-bold text-emerald-400 font-mono mt-0.5">$3,420</p>
                        </div>
                        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-left">
                          <p className="text-[7.5px] text-zinc-500 uppercase font-bold tracking-wider">Match Rooms</p>
                          <p className="text-xs font-bold text-purple-400 font-mono mt-0.5">85 Active</p>
                        </div>
                      </div>

                      {/* SVG Line Graph Mock */}
                      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 h-[115px] flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[7.5px] text-zinc-500">
                          <span>TRAFFIC FLOW MONITOR</span>
                          <span className="text-blue-400">● Live (60s)</span>
                        </div>
                        <svg className="w-full h-16 pt-1 text-blue-500" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path 
                            d="M0 25 C10 20, 15 28, 25 15 C35 2, 45 18, 55 10 C65 2, 75 14, 85 8 C95 2, 98 5, 100 2" 
                            stroke="currentColor" 
                            strokeWidth="1.5" 
                            strokeLinecap="round"
                          />
                          <path 
                            d="M0 25 C10 20, 15 28, 25 15 C35 2, 45 18, 55 10 C65 2, 75 14, 85 8 C95 2, 98 5, 100 2 V30 H0 Z" 
                            fill="url(#dash-chart-grad)"
                          />
                          <defs>
                            <linearGradient id="dash-chart-grad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.15" />
                              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Details */}
              <div className="col-span-1 lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono text-purple-500 uppercase tracking-wider">{featuredWeb.subtitle}</span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">{featuredWeb.title}</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  {featuredWeb.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {featuredWeb.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {(activeCategory === 'all' || activeCategory === 'mobile') && (
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="col-span-1 lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">{sarasPos.title}</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  {sarasPos.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {sarasPos.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-1 lg:col-span-6 flex justify-center items-center h-[320px] relative mt-8 lg:mt-0 select-none">
                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[5%] md:left-[15%] top-5 w-[190px] h-[250px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '-6deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><ShoppingCart size={11} className="text-emerald-400" /> Products</span>
                    <span className="text-[8px] text-zinc-500">12 items</span>
                  </div>
                  <div className="space-y-2 py-3 flex-1">
                    {[
                      { name: 'Espresso', price: '₹120', stock: '24' },
                      { name: 'Cold Coffee', price: '₹180', stock: '16' },
                      { name: 'Pastry', price: '₹95', stock: '31' },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/5 text-[8px]">
                        <div>
                          <p className="text-white font-medium">{item.name}</p>
                          <p className="text-[7px] text-zinc-500">{item.stock} in stock</p>
                        </div>
                        <span className="font-mono text-emerald-400">{item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-[7px] text-zinc-500 tracking-wider">Tap to add to bill</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[30%] md:left-[38%] top-[-18px] w-[200px] h-[280px] rounded-2xl bg-zinc-900/90 border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.9)] p-4 flex flex-col justify-between z-10"
                  style={{ rotate: '2deg' }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><CreditCard size={11} className="text-emerald-400" /> Saras POS</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center py-3 text-center">
                    <p className="text-[8px] uppercase tracking-widest text-zinc-500">Current bill</p>
                    <p className="text-2xl font-extrabold text-white font-mono mt-1">₹1,840</p>
                    <div className="mt-3 flex justify-center gap-1.5">
                      {['UPI', 'Card', 'Cash'].map((method) => (
                        <span key={method} className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[7px] text-zinc-300">{method}</span>
                      ))}
                    </div>
                  </div>
                  <div className="h-7 rounded-lg bg-emerald-500 text-black text-[8px] font-bold flex items-center justify-center">Charge ₹1,840</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute right-[5%] md:right-[15%] top-7 w-[190px] h-[250px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '8deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><BarChart3 size={11} className="text-blue-400" /> Today</span>
                    <span className="text-[8px] text-zinc-500">Live</span>
                  </div>
                  <div className="flex-1 py-3 flex flex-col justify-center">
                    <p className="text-[8px] text-zinc-500">Collected</p>
                    <p className="text-sm font-bold text-white font-mono">₹28,460</p>
                    <svg className="w-full h-12 pt-1 text-emerald-500" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 24 C12 18, 18 26, 30 12 C42 2, 50 20, 62 10 C74 0, 84 14, 100 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M0 24 C12 18, 18 26, 30 12 C42 2, 50 20, 62 10 C74 0, 84 14, 100 5 V30 H0 Z" fill="url(#pos-chart-grad)" />
                      <defs>
                        <linearGradient id="pos-chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="flex justify-between text-[7px] text-zinc-500 mt-1">
                      <span>Orders</span>
                      <span className="text-white font-mono">86</span>
                    </div>
                  </div>
                  <div className="text-center text-[7px] text-zinc-500">Live sales summary</div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {(activeCategory === 'all' || activeCategory === 'mobile') && (
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8"
            >
              <div className="col-span-1 lg:col-span-6 flex justify-center items-center h-[320px] relative mt-8 lg:mt-0 select-none">
                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[5%] md:left-[15%] top-6 w-[190px] h-[250px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '-6deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><Wallet size={11} className="text-purple-400" /> Wallet</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="flex-1 py-3 flex flex-col items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-2">
                      <Wallet size={20} className="text-white" />
                    </div>
                    <p className="text-[10px] font-bold text-white font-mono">0x8f...3a91</p>
                    <p className="text-[8px] text-zinc-500 mt-1">Ethereum Mainnet</p>
                    <div className="mt-3 w-full p-2 rounded-lg bg-white/[0.03] border border-white/5 text-center">
                      <p className="text-[7px] text-zinc-500">Balance</p>
                      <p className="text-[10px] font-bold text-white font-mono">2.48 ETH</p>
                    </div>
                  </div>
                  <div className="text-center text-[7px] text-zinc-500">Wallet connected</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute left-[30%] md:left-[38%] top-[-18px] w-[200px] h-[280px] rounded-2xl bg-zinc-900/90 border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.9)] p-4 flex flex-col justify-between z-10"
                  style={{ rotate: '2deg' }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><TrendingUp size={11} className="text-blue-400" /> Dashboard</span>
                    <span className="text-[8px] text-emerald-400">+12.4%</span>
                  </div>
                  <div className="flex-1 py-3 flex flex-col justify-center">
                    <p className="text-[8px] text-zinc-500">Total value</p>
                    <p className="text-xl font-extrabold text-white font-mono">$24,860</p>
                    <svg className="w-full h-12 pt-1 text-blue-500" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 25 C10 20, 16 27, 26 14 C36 3, 44 19, 56 9 C68 1, 78 16, 88 6 C94 1, 98 4, 100 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M0 25 C10 20, 16 27, 26 14 C36 3, 44 19, 56 9 C68 1, 78 16, 88 6 C94 1, 98 4, 100 2 V30 H0 Z" fill="url(#defi-chart-grad)" />
                      <defs>
                        <linearGradient id="defi-chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="space-y-1.5 mt-1">
                      {[
                        { symbol: 'ETH', amount: '2.48', value: '$8,120' },
                        { symbol: 'USDC', amount: '9,420', value: '$9,420' },
                        { symbol: 'ABC', amount: '1,840', value: '$7,320' },
                      ].map((token) => (
                        <div key={token.symbol} className="flex items-center justify-between text-[8px]">
                          <span className="text-zinc-300 font-medium">{token.symbol}</span>
                          <span className="text-zinc-500 font-mono">{token.amount}</span>
                          <span className="text-white font-mono">{token.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-center text-[7px] text-zinc-500 tracking-wider">Portfolio overview</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 30 }}
                  className="absolute right-[5%] md:right-[15%] top-7 w-[190px] h-[250px] rounded-2xl glass-card border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.8)] p-3.5 flex flex-col justify-between"
                  style={{ rotate: '8deg', transformOrigin: 'bottom center' }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold flex items-center gap-1.5"><Coins size={11} className="text-blue-400" /> Activity</span>
                    <span className="text-[8px] text-zinc-500">Recent</span>
                  </div>
                  <div className="space-y-2 py-3 flex-1">
                    {[
                      { action: 'Swap', detail: 'ETH → ABC', tone: 'text-emerald-400' },
                      { action: 'Stake', detail: '1,200 ABC', tone: 'text-purple-400' },
                      { action: 'Receive', detail: '0.42 ETH', tone: 'text-blue-400' },
                    ].map((item) => (
                      <div key={item.action} className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                        <p className={`text-[8px] font-bold ${item.tone}`}>{item.action}</p>
                        <p className="text-[7px] text-zinc-500 mt-0.5">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-[7px] text-zinc-500">On-chain transactions</div>
                </motion.div>
              </div>

              <div className="col-span-1 lg:col-span-6 lg:order-last space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">{abcdefi.title}</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  {abcdefi.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {abcdefi.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8"
          >
            <div className="col-span-1 lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl md:text-3xl font-extrabold text-white">{pustakaNasional.title}</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                {pustakaNasional.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {pustakaNasional.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300 font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-1 lg:col-span-6 flex justify-center items-center h-[320px] relative mt-8 lg:mt-0 select-none">
              <motion.div
                whileHover={{ scale: 1.03, zIndex: 20 }}
                className="absolute left-[2%] md:left-[4%] top-8 w-[300px] h-[225px] rounded-xl bg-zinc-950 border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.85)] overflow-hidden"
                style={{ rotate: '-3deg', transformOrigin: 'bottom center' }}
              >
                <div className="h-7 border-b border-white/8 bg-zinc-900/60 px-3 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/80" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <div className="w-2 h-2 rounded-full bg-green-500/80" />
                  <div className="mx-auto bg-black/45 border border-white/5 rounded-md px-8 py-0.5 text-[8px] text-zinc-400 font-mono">
                    PUSTAKA NASIONAL
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold flex items-center gap-1.5"><BookOpen size={11} className="text-amber-400" /> PUSTAKA NASIONAL</span>
                    <span className="flex items-center gap-1 text-[7px] text-zinc-500"><Search size={9} /> Search books</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { title: 'Atomic Habits', price: '₹399', tone: 'from-amber-500 to-orange-600' },
                      { title: 'The Almanack', price: '₹520', tone: 'from-blue-500 to-indigo-600' },
                      { title: 'Deep Work', price: '₹350', tone: 'from-emerald-500 to-teal-600' },
                    ].map((book) => (
                      <div key={book.title} className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                        <div className={`h-14 rounded bg-gradient-to-br ${book.tone} mb-2`} />
                        <p className="text-[7px] text-white font-medium truncate">{book.title}</p>
                        <p className="text-[7px] text-zinc-500 font-mono mt-0.5">{book.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, zIndex: 30 }}
                className="absolute right-[2%] md:right-[8%] top-[-10px] w-[155px] h-[265px] rounded-2xl bg-zinc-900/90 border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.9)] p-3 flex flex-col justify-between z-10"
                style={{ rotate: '6deg', transformOrigin: 'bottom center' }}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[9px] font-bold flex items-center gap-1.5"><BookOpen size={10} className="text-amber-400" /> Books</span>
                  <span className="flex items-center gap-1 text-[7px] text-zinc-500"><ShoppingBag size={9} /> 2</span>
                </div>
                <div className="flex-1 py-3">
                  <div className="h-24 rounded-lg bg-gradient-to-br from-rose-500 to-purple-600 flex items-end p-2">
                    <span className="text-[8px] font-bold text-white">Featured Read</span>
                  </div>
                  <p className="text-[9px] font-bold text-white mt-2">Atomic Habits</p>
                  <p className="text-[7px] text-zinc-500">James Clear</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] font-bold text-amber-400 font-mono">₹399</span>
                    <span className="px-2 py-1 rounded-md bg-white/10 text-[7px] text-white">Add</span>
                  </div>
                </div>
                <div className="h-7 rounded-lg bg-blue-500 text-white text-[8px] font-bold flex items-center justify-center">View cart</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

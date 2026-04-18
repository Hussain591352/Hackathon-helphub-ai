import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useUser } from '../contexts/UserContext';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Button } from '../components/ui/Button';
import { BrainCircuit, TrendingUp, Users, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { user, profile } = useUser();
  const [stats, setStats] = useState({
    activeRequests: 0,
    myContributions: 0,
    impactScore: 0,
  });
  const [recentNotifications, setRecentNotifications] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    // Simulate fetching dashboard stats
    // In a real app, these would be real aggregate queries or counter docs
    setStats({
      activeRequests: 12,
      myContributions: profile?.contributions || 0,
      impactScore: (profile?.trustScore || 85) * 1.2,
    });

    // Mock recent activity for the UI feel
    setRecentNotifications([
      { id: 1, type: 'status_change', content: 'Your request "React help" was marked as solved!', time: '2h ago' },
      { id: 2, type: 'new_match', content: 'Hassan Ali offered to help with your project.', time: '5h ago' },
      { id: 3, type: 'reputation_boost', content: 'You earned the "Community Pillar" badge!', time: '1d ago' },
    ]);
  }, [user, profile]);

  return (
    <div className="min-h-screen pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#1d8f76]">Dashboard Hub</p>
            <h1 className="text-6xl font-extrabold tracking-tighter text-[#141414] leading-[0.9]">
              Welcome back,<br />
              <span className="text-[#141414]/90">{profile?.name || 'Explorer'}.</span>
            </h1>
            <p className="text-gray-400 text-lg font-medium">Tracking your community pulse and reputation growth.</p>
          </div>
          <Link to="/requests/create">
            <button className="bg-[#141414] text-white px-8 py-4 rounded-3xl font-extrabold text-sm transition-all shadow-xl shadow-black/10 hover:bg-black active:scale-95">
              New Help Request
            </button>
          </Link>
        </div>

        {/* Top Stats Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="premium-card flex justify-between items-center group hover:bg-[#141414] transition-all duration-500 hover:ring-0">
              <div className="space-y-1 group-hover:text-white transition-colors">
                 <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-300">Active Signals</p>
                 <p className="text-5xl font-black tracking-tight">{stats.activeRequests}</p>
                 <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider group-hover:text-emerald-400">Open community requests</p>
              </div>
              <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center text-[#1d8f76] group-hover:bg-white/10 group-hover:text-white transition-colors">
                 <TrendingUp className="w-8 h-8" />
              </div>
           </div>

           <div className="premium-card flex justify-between items-center group hover:bg-[#141414] transition-all duration-500 hover:ring-0">
              <div className="space-y-1 group-hover:text-white transition-colors">
                 <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-300">Contribution Count</p>
                 <p className="text-5xl font-black tracking-tight">{stats.myContributions}</p>
                 <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider group-hover:text-blue-400">Validated supports provided</p>
              </div>
              <div className="w-16 h-16 rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-white/10 group-hover:text-white transition-colors">
                 <CheckCircle2 className="w-8 h-8" />
              </div>
           </div>

           <div className="premium-card flex justify-between items-center group hover:bg-[#141414] transition-all duration-500 hover:ring-0">
              <div className="space-y-1 group-hover:text-white transition-colors">
                 <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-300">Impact Score</p>
                 <p className="text-5xl font-black tracking-tight">{Math.floor(stats.impactScore)}</p>
                 <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider group-hover:text-orange-400">Reputation metric (Top 10%)</p>
              </div>
              <div className="w-16 h-16 rounded-3xl bg-orange-50 flex items-center justify-center text-orange-600 group-hover:bg-white/10 group-hover:text-white transition-colors">
                 <Star className="w-8 h-8" />
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* AI Pulse Sidebar like Image 7 */}
          <div className="lg:col-span-5 space-y-12">
             <div className="bg-[#141414] text-white p-12 space-y-10 rounded-[48px] relative overflow-hidden shadow-2xl">
                <div className="relative z-10 space-y-8">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1d8f76] flex items-center justify-center text-white">
                         <BrainCircuit className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl font-extrabold tracking-tight">AI Pulse Insights</h2>
                   </div>
                   
                   <div className="space-y-8">
                      <div className="space-y-4">
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1d8f76]">Community Analysis</p>
                        <p className="text-gray-300 text-base leading-relaxed font-medium italic">
                          "Currently seeing a surge in <b>React</b> and <b>UI/UX</b> requests within Batch 17. Mentors with JavaScript debugging skills are in highest demand this evening. Reputation threshold for priority signals is currently at<b> 82%</b>."
                        </p>
                      </div>

                      <div className="space-y-4">
                         <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500">Trending Topics</p>
                         <div className="flex flex-wrap gap-2">
                            {['React Hooks', 'Tailwind CSS', 'Firebase Rules', 'Portfolio Review', 'Next.js'].map(t => (
                              <span key={t} className="px-5 py-2 bg-white/5 border border-white/5 text-gray-300 text-[11px] font-bold rounded-xl transition-colors hover:bg-white/10 cursor-default">{t}</span>
                            ))}
                         </div>
                      </div>

                      <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                         <div className="flex -space-x-3">
                            {[1,2,3,4].map(i => (
                              <div key={i} className="w-10 h-10 rounded-full border-[3px] border-[#141414] bg-[#1d8f76] flex items-center justify-center font-black text-xs">
                                {String.fromCharCode(64 + i)}
                              </div>
                            ))}
                         </div>
                         <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#1d8f76]">4 Top Mentors Online</p>
                      </div>
                   </div>
                </div>
                {/* Decorative background circle */}
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-[#1d8f76]/10 rounded-full blur-[80px]" />
             </div>

             <div className="space-y-6">
                <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-gray-300 pl-4">Recent Community Signals</h3>
                <div className="space-y-3">
                   {recentNotifications.map(n => (
                     <div key={n.id} className="p-6 bg-white rounded-[32px] border border-white shadow-sm flex items-start gap-4 transition-all hover:translate-x-1 cursor-default">
                        <div className="w-2 h-2 rounded-full bg-[#1d8f76] mt-1.5 shrink-0 animate-pulse" />
                        <div className="space-y-1">
                           <p className="text-sm font-bold text-[#141414] leading-snug">{n.content}</p>
                           <p className="text-[10px] font-extrabold text-gray-300 uppercase tracking-widest">{n.time}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Main Activity View */}
          <div className="lg:col-span-7 space-y-12">
             <div className="flex justify-between items-end px-4 border-l-2 border-[#141414]/5 pl-8">
                <div className="space-y-2">
                   <h2 className="text-4xl font-extrabold text-[#141414] tracking-tighter">Your Activity Hub</h2>
                   <p className="text-sm text-gray-400 font-medium">Manage your open requests and helper offers.</p>
                </div>
                <Link to="/profile" className="text-[11px] font-extrabold text-[#1d8f76] hover:underline uppercase tracking-widest">Full reputation history</Link>
             </div>

             <div className="space-y-6">
                <div className="premium-card space-y-8 group hover:ring-1 hover:ring-[#141414]/5 transition-all">
                   <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                         <span className="px-4 py-1.5 bg-emerald-100/50 text-[#1d8f76] text-[11px] font-bold rounded-full">Programming</span>
                         <span className="px-4 py-1.5 bg-red-50 text-red-500 text-[11px] font-bold rounded-full">High Urgency</span>
                      </div>
                      <span className="text-[10px] font-extrabold text-gray-300 uppercase tracking-widest">Active since yesterday</span>
                   </div>
                   
                   <div className="space-y-3">
                      <h3 className="text-2xl font-extrabold text-[#141414] tracking-tight leading-tight transition-colors group-hover:text-[#1d8f76]">Need help with TypeScript Generic types in React components</h3>
                      <p className="text-gray-400 text-base font-medium leading-relaxed italic">"I am struggling to pass a generic type to a reusable table component. Any mentor who has experience with advanced TS would be great..."</p>
                   </div>
                   
                   <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[#141414]/5 gap-6">
                      <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2.5">
                           <Users className="w-4 h-4 text-gray-300" />
                           <span className="text-[12px] font-extrabold text-gray-400">3 Helpers signal</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                           <CheckCircle2 className="w-4 h-4 text-[#1d8f76]" />
                           <span className="text-[12px] font-extrabold text-[#1d8f76] uppercase tracking-wider">In Progress</span>
                        </div>
                      </div>
                      <Link to="/messages">
                        <button className="bg-gray-50 text-[#141414] px-6 py-3 rounded-2xl text-[13px] font-bold group-hover:bg-[#141414] group-hover:text-white transition-all shadow-sm">
                          Go to context chat
                        </button>
                      </Link>
                   </div>
                </div>

                <div className="p-16 border-[3px] border-dashed border-[#141414]/5 rounded-[48px] text-center space-y-6">
                   <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mx-auto text-gray-200">
                      <Sparkles className="w-8 h-8" />
                   </div>
                   <div className="space-y-2">
                      <p className="text-lg font-bold text-[#141414]">No other activity signal</p>
                      <p className="text-sm text-gray-400 font-medium max-w-sm mx-auto">Additional community activities will populate here as you interact with the community feed.</p>
                   </div>
                   <Link to="/explore">
                    <button className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#1d8f76] hover:translate-y-[-2px] transition-transform">Explore community feed</button>
                   </Link>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

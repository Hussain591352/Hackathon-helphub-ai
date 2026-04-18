import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../services/firebase';
import { useUser } from '../contexts/UserContext';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Trophy, ShieldCheck, Flame, Star, TrendingUp } from 'lucide-react';

interface LeaderboardUser {
  id: string;
  name: string;
  trustScore: number;
  contributions: number;
  badges: string[];
  roles: string[];
}

export default function LeaderboardPage() {
  const { user } = useUser();
  const [topUsers, setTopUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'users'),
      orderBy('trustScore', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LeaderboardUser[];
      setTopUsers(data);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  return (
    <div className="min-h-screen pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Header Block Section */}
        <div className="dark-header">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#1d8f76]/20 text-[#1d8f76] flex items-center justify-center border border-[#1d8f76]/30">
                 <Trophy className="w-6 h-6" />
              </div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#1d8f76]">Trust Graph / Rankings</p>
            </div>
            <h1 className="text-6xl md:text-[80px] font-extrabold tracking-tighter leading-[0.85] max-w-4xl">
              Honoring those who build <br />
              the community ecosystem.
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl font-medium leading-relaxed">
              Our community trust graph is powered by contribution history, solved requests, and community reputation. 
              Top helpers unlock premium platform signals and badges as they scale the impact chart.
            </p>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-emerald-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[140px]" />
        </div>

        {/* Top 3 Podium Cards section like image 5 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {topUsers.slice(0, 3).map((u, i) => (
             <div key={u.id} className="premium-card space-y-8 relative overflow-hidden group hover:ring-1 hover:ring-[#141414]/5 transition-all">
               <div className="flex justify-between items-start">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-sm",
                    i === 0 ? "bg-[#FCD34D] text-[#141414]" : 
                    i === 1 ? "bg-gray-100 text-gray-400" : "bg-orange-100 text-orange-600"
                  )}>
                    {i + 1}
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-extrabold text-gray-300 uppercase tracking-widest">Impact</p>
                    <p className="text-2xl font-black text-[#141414]">{u.contributions}</p>
                  </div>
               </div>
               
               <div className="space-y-4">
                  <div className="w-20 h-20 rounded-3xl bg-[#141414] flex items-center justify-center text-white text-4xl font-black shadow-2xl">
                    {u.name[0]}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-[#141414] tracking-tight">{u.name}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {u.badges.slice(0, 2).map(b => (
                        <span key={b} className="text-[10px] font-extrabold uppercase tracking-tighter bg-emerald-50 text-[#1d8f76] px-2.5 py-1 rounded-lg">{b}</span>
                      ))}
                    </div>
                  </div>
               </div>

               <div className="pt-6 border-t border-[#141414]/5 flex justify-between items-center">
                  <p className="text-[11px] font-extrabold uppercase text-gray-400">Trust Score</p>
                  <p className="text-xl font-black text-[#1d8f76]">{u.trustScore}%</p>
               </div>
               
               {/* Aesthetic decoration */}
               <div className={cn(
                  "absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-3xl opacity-20",
                  i === 0 ? "bg-amber-400" : i === 1 ? "bg-blue-400" : "bg-orange-400"
               )} />
             </div>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Why Trust Matters Sidebar */}
          <div className="lg:col-span-4 space-y-10">
             <div className="space-y-4 sticky top-40">
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#1d8f76]">Reputation</p>
                  <h2 className="text-4xl font-extrabold tracking-tight text-[#141414]">Building real world trust.</h2>
                </div>
                <p className="text-gray-400 text-sm font-medium leading-relaxed">
                  Unlike traditional platforms, trust scores at HelpHub are tied to real-world outcomes and verified community peer-reviews.
                </p>

                <div className="space-y-3 pt-6">
                  {[
                    { title: "Verified solves", icon: ShieldCheck },
                    { title: "Mentor status", icon: Star },
                    { title: "AI match priority", icon: Flame }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-white rounded-3xl border border-white shadow-sm font-bold text-sm text-[#141414]">
                      <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-[#1d8f76]">
                        <item.icon className="w-5 h-5" />
                      </div>
                      {item.title}
                    </div>
                  ))}
                </div>
             </div>
          </div>

          {/* Detailed Leaderboard Table */}
          <div className="lg:col-span-8">
             <div className="premium-card overflow-hidden">
                <div className="flex justify-between items-center border-b border-[#141414]/5 pb-10 mb-10">
                   <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-300">Detailed Rankings</p>
                   <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#1d8f76]">Live Community Signal</p>
                </div>

                <div className="space-y-2">
                   {/* Table Header */}
                   <div className="grid grid-cols-12 px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-gray-300 border-b border-[#141414]/5 mb-4">
                      <div className="col-span-1">Rank</div>
                      <div className="col-span-6">Helper</div>
                      <div className="col-span-2 text-right">Impact</div>
                      <div className="col-span-3 text-right">Trust Score</div>
                   </div>

                   <AnimatePresence mode="popLayout">
                    {topUsers.map((user, i) => (
                      <motion.div
                        key={user.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="grid grid-cols-12 items-center px-6 py-6 rounded-3xl group hover:bg-gray-50 transition-all border border-transparent hover:border-[#141414]/5"
                      >
                         <div className="col-span-1 font-black text-gray-300 text-lg group-hover:text-[#141414] transition-colors">{i + 1}</div>
                         <div className="col-span-6 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#141414] flex items-center justify-center text-white text-xl font-black">
                               {user.name[0]}
                            </div>
                            <div className="space-y-0.5">
                               <p className="font-extrabold text-[#141414] tracking-tight">{user.name}</p>
                               <div className="flex flex-wrap gap-1">
                                  {user.badges.slice(0, 1).map(b => (
                                    <span key={b} className="text-[9px] font-extrabold uppercase tracking-tighter bg-emerald-50 text-[#1d8f76] px-2 py-0.5 rounded-md">{b}</span>
                                  ))}
                               </div>
                            </div>
                         </div>
                         <div className="col-span-2 text-right font-black text-[#141414] text-lg">{user.contributions}</div>
                         <div className="col-span-3 text-right font-black text-[#1d8f76] text-lg">{user.trustScore}%</div>
                      </motion.div>
                    ))}
                   </AnimatePresence>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

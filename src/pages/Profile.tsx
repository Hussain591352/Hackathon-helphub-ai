import React from 'react';
import { motion } from 'motion/react';
import { useUser } from '../contexts/UserContext';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Button } from '../components/ui/Button';
import { User, MapPin, Mail, Award, ShieldCheck, Github, LogOut, Settings } from 'lucide-react';
import { auth } from '../services/firebase';
import { useNavigate, Link } from 'react-router-dom';

export default function ProfilePage() {
  const { profile, user } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Premium Profile Header Section like image 6 */}
        <div className="dark-header flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
           <div className="relative">
              <div className="w-32 h-32 md:w-56 md:h-56 rounded-[56px] bg-[#1d8f76] flex items-center justify-center text-white text-[120px] font-black shadow-2xl shadow-emerald-500/10 transition-transform hover:scale-[1.02] cursor-default">
                 {profile.name[0]}
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#141414] shadow-xl border border-white/10">
                 <ShieldCheck className="w-6 h-6" />
              </div>
           </div>
           
           <div className="flex-1 space-y-6">
              <div className="space-y-3">
                 <div className="flex flex-col md:flex-row items-center gap-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white">{profile.name}</h1>
                    <div className="flex gap-2">
                       {profile.badges.map(b => (
                         <span key={b} className="bg-white/10 text-emerald-400 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-xl border border-white/5 flex items-center gap-2">
                            <Award className="w-3.5 h-3.5" /> {b}
                         </span>
                       ))}
                    </div>
                 </div>
                 <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-400 font-bold uppercase tracking-widest">
                    <p className="flex items-center gap-2.5 hover:text-white transition-colors cursor-default"><MapPin className="w-4 h-4 text-[#1d8f76]" /> {profile.location}</p>
                    <p className="flex items-center gap-2.5 hover:text-white transition-colors cursor-default"><Mail className="w-4 h-4 text-[#1d8f76]" /> {profile.email}</p>
                 </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                 {profile.roles.map(role => (
                    <span key={role} className="px-5 py-2 bg-emerald-500/10 text-[#1d8f76] border border-white/5 text-[11px] font-extrabold uppercase tracking-widest rounded-2xl">
                      {role.replace('_', ' ')}
                    </span>
                 ))}
              </div>
           </div>

           <div className="flex flex-col gap-3 min-w-[200px]">
              <button className="bg-white text-[#141414] px-8 py-4 rounded-3xl font-extrabold text-xs uppercase tracking-widest transition-all hover:bg-white/90 active:scale-95 shadow-xl shadow-black/20 flex items-center justify-center gap-3">
                 <Settings className="w-4 h-4" /> Account Settings
              </button>
              <button onClick={handleLogout} className="bg-white/5 text-red-400 border border-white/5 px-8 py-4 rounded-3xl font-extrabold text-xs uppercase tracking-widest transition-all hover:bg-red-500/10 active:scale-95 flex items-center justify-center gap-3">
                 <LogOut className="w-4 h-4" /> Terminate Session
              </button>
           </div>
           
           <div className="absolute top-0 right-0 w-[60%] h-[100%] bg-[#1d8f76]/5 rounded-full blur-[140px] pointer-events-none" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
           
           {/* Trust & Identity Column */}
           <div className="lg:col-span-5 space-y-10">
              <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-gray-300 pl-4">Identity & Trust Graph</h3>
              <div className="premium-card space-y-12">
                 <div className="space-y-6">
                    <div className="flex justify-between items-end">
                       <p className="text-[12px] font-extrabold text-[#141414] uppercase tracking-[0.2em]">Platform Trust Rating</p>
                       <p className="text-4xl font-black text-[#1d8f76]">{profile.trustScore}%</p>
                    </div>
                    <div className="w-full h-4 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${profile.trustScore}%` }}
                          transition={{ duration: 2, ease: "easeOut" }}
                          className="h-full bg-[#1d8f76] rounded-full shadow-lg shadow-emerald-500/20" 
                       />
                    </div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider italic">Verified via {profile.contributions} discrete peer-reviewed actions.</p>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    <div className="p-8 bg-gray-50 rounded-[32px] space-y-2 border border-white">
                       <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-300">Total Impact</p>
                       <p className="text-4xl font-black text-[#141414]">{profile.contributions}</p>
                    </div>
                    <div className="p-8 bg-gray-50 rounded-[32px] space-y-2 border border-white">
                       <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-300">Helper Rank</p>
                       <p className="text-4xl font-black text-[#141414]">#42</p>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="flex items-center gap-3 pl-2">
                       <ShieldCheck className="w-5 h-5 text-[#1d8f76]" />
                       <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#141414]">Verified Capability Stack</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {profile.skills.map(s => (
                         <span key={s} className="px-5 py-2.5 bg-white border border-[#141414]/5 text-[11px] font-extrabold text-[#141414] rounded-2xl shadow-sm hover:border-[#1d8f76] transition-colors cursor-default">
                           {s}
                         </span>
                       ))}
                    </div>
                 </div>
              </div>
           </div>

           {/* Interests & Activity Column */}
           <div className="lg:col-span-7 space-y-12">
              <div className="space-y-6">
                <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-gray-300 pl-4">Community Narrative</h3>
                <div className="premium-card min-h-[400px] flex flex-col border-[#141414]/5 bg-white/50 backdrop-blur-sm">
                   <div className="flex-1 space-y-8">
                      <div className="space-y-4">
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-300">Professional Bio</p>
                        <p className="text-[#141414]/80 text-lg leading-relaxed font-medium italic border-l-4 border-[#1d8f76] pl-10">
                           "{profile.interests.join('. ')}"
                        </p>
                      </div>

                      <div className="pt-12 space-y-6">
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-300">Reputation Events</p>
                        <div className="space-y-4">
                           {[
                             { title: "First Support Action", date: "Jan 2026", type: "Milestone" },
                             { title: "Reputation Threshold Reached", date: "Feb 2026", type: "Trust" }
                           ].map((event, i) => (
                             <div key={i} className="flex justify-between items-center p-6 bg-gray-50/50 rounded-3xl border border-white group hover:bg-white transition-all shadow-sm">
                                <div className="space-y-1">
                                   <p className="text-sm font-bold text-[#141414]">{event.title}</p>
                                   <p className="text-[10px] font-extrabold text-gray-300 uppercase tracking-widest">{event.date}</p>
                                </div>
                                <span className="px-4 py-1.5 bg-white border border-[#141414]/5 text-[10px] font-black uppercase tracking-widest rounded-xl">
                                   {event.type}
                                </span>
                             </div>
                           ))}
                        </div>
                      </div>
                   </div>

                   <div className="pt-12 flex gap-4">
                      <Button variant="outline" size="icon" className="rounded-3xl w-16 h-16 bg-white border-[#141414]/5 shadow-sm hover:ring-2 hover:ring-[#1d8f76]/20 transition-all">
                         <Github className="w-6 h-6" />
                      </Button>
                      <button className="flex-1 bg-[#141414] text-white rounded-3xl font-extrabold uppercase tracking-widest text-xs h-16 shadow-xl shadow-black/10 hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-3">
                         View Professional Portfolio
                      </button>
                   </div>
                </div>
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}

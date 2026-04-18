import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, orderBy, onSnapshot, where } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../services/firebase';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Button } from '../components/ui/Button';
import { Search, Filter, MapPin, Users, ChevronRight, Clock } from 'lucide-react';
import { formatDate } from '../lib/utils';

interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'Solved';
  tags: string[];
  authorName: string;
  location: string;
  helperIds: string[];
  createdAt: any;
}

export default function ExplorePage() {
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [urgencyFilter, setUrgencyFilter] = useState('All');

  useEffect(() => {
    const q = query(
      collection(db, 'requests'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as HelpRequest[];
      setRequests(data);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const filteredRequests = requests.filter(req => {
    const catMatch = categoryFilter === 'All' || req.category === categoryFilter;
    const urgMatch = urgencyFilter === 'All' || req.urgency === urgencyFilter;
    return catMatch && urgMatch;
  });

  return (
    <div className="min-h-screen pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header Section - Dark themed like image 4 */}
        <div className="dark-header">
          <div className="relative z-10 space-y-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#1d8f76]">Explore / Feed</p>
            <h1 className="text-6xl md:text-[80px] font-extrabold tracking-tighter leading-[0.85] max-w-4xl">
              Browse help requests with filterable community context.
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl font-medium">
              Filter by category, urgency, skills, and location to surface the best matches. 
              Real-time updates ensure you never miss a chance to help.
            </p>
          </div>
          {/* Decorative background elements */}
          <div className="absolute -top-20 -right-20 w-[60%] h-[60%] bg-emerald-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[140px]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Filters Sidebar */}
          <div className="lg:col-span-3">
            <div className="sticky top-40 space-y-12">
              <div className="space-y-3">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#1d8f76]">Refine the feed</p>
                <h2 className="text-4xl font-extrabold tracking-tight text-[#141414]">Filters</h2>
              </div>

               <div className="space-y-10">
                <div className="space-y-4">
                   <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">Category</p>
                   <div className="flex flex-wrap gap-2">
                     {['All', 'Web Development', 'Design', 'Career', 'Programming'].map(cat => (
                       <button
                         key={cat}
                         onClick={() => setCategoryFilter(cat)}
                         className={cn(
                           "px-5 py-2.5 rounded-2xl text-[13px] font-bold border transition-all active:scale-95",
                           categoryFilter === cat 
                            ? "bg-[#141414] text-white border-[#141414] shadow-lg shadow-black/10" 
                            : "bg-white text-gray-500 border-[#141414]/5 hover:border-[#141414]/20 hover:bg-gray-50"
                         )}
                       >
                         {cat}
                       </button>
                     ))}
                   </div>
                </div>

                <div className="space-y-4">
                   <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">Urgency</p>
                   <div className="flex flex-wrap gap-2">
                     {['All', 'Low', 'Medium', 'High'].map(urg => (
                       <button
                         key={urg}
                         onClick={() => setUrgencyFilter(urg)}
                         className={cn(
                           "px-5 py-2.5 rounded-2xl text-[13px] font-bold border transition-all active:scale-95",
                           urgencyFilter === urg 
                            ? "bg-[#141414] text-white border-[#141414] shadow-lg shadow-black/10" 
                            : "bg-white text-gray-500 border-[#141414]/5 hover:border-[#141414]/20 hover:bg-gray-50"
                         )}
                       >
                         {urg}
                       </button>
                     ))}
                   </div>
                </div>
              </div>

              <div className="p-8 bg-white/60 backdrop-blur-sm rounded-[40px] border border-white/50 space-y-4 shadow-sm">
                 <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[11px] font-extrabold text-emerald-800/60 uppercase tracking-widest">Feed Status</p>
                 </div>
                 <p className="text-sm font-bold text-[#141414]">Real-time active</p>
                 <p className="text-[12px] text-gray-400 leading-relaxed font-medium">Showing {filteredRequests.length} matching requests from the community.</p>
              </div>
            </div>
          </div>

          {/* Requests Feed */}
          <div className="lg:col-span-9">
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredRequests.map((req, i) => (
                  <motion.div
                    key={req.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/requests/${req.id}`}>
                      <div className="premium-card hover:-translate-y-1 transition-all group relative overflow-hidden ring-0 hover:ring-1 hover:ring-[#141414]/5">
                        <div className="flex flex-col md:flex-row justify-between gap-10">
                          <div className="space-y-6 flex-1">
                            <div className="flex flex-wrap gap-2">
                              <span className="px-4 py-1.5 bg-emerald-100/50 text-[#1d8f76] text-[11px] font-bold rounded-full">{req.category}</span>
                              <span className={cn(
                                "px-4 py-1.5 text-[11px] font-bold rounded-full",
                                req.urgency === 'High' ? "bg-red-50 text-red-500" : 
                                req.urgency === 'Medium' ? "bg-orange-50 text-orange-500" : "bg-blue-50 text-blue-500"
                              )}>{req.urgency}</span>
                              {req.status === 'Solved' && <span className="px-4 py-1.5 bg-gray-50 text-gray-400 text-[11px] font-bold rounded-full">Solved</span>}
                            </div>
                            
                            <h3 className="text-3xl font-extrabold text-[#141414] leading-[1.1] tracking-tight group-hover:text-[#1d8f76] transition-colors">{req.title}</h3>
                            <p className="text-gray-400 text-base line-clamp-2 leading-relaxed font-medium">{req.description}</p>
                            
                            <div className="flex flex-wrap gap-2 pt-2">
                              {req.tags.slice(0, 4).map(tag => (
                                <span key={tag} className="px-4 py-1.5 bg-white border border-[#141414]/5 text-gray-500 text-[11px] font-bold rounded-xl">{tag}</span>
                              ))}
                              {req.tags.length > 4 && <span className="text-[11px] text-gray-300 font-bold self-center">+{req.tags.length - 4}</span>}
                            </div>
                          </div>

                          <div className="md:w-64 flex flex-col justify-between items-end border-l border-[#141414]/5 pl-10">
                            <div className="text-right space-y-1.5 w-full">
                              <p className="text-[10px] font-extrabold text-gray-300 uppercase tracking-[0.2em]">Requester</p>
                              <p className="text-lg font-extrabold text-[#141414]">{req.authorName}</p>
                              <p className="text-[12px] text-gray-400 font-bold flex items-center justify-end gap-1.5">
                                <MapPin className="w-3.5 h-3.5" /> {req.location}
                              </p>
                            </div>

                            <div className="flex items-center justify-between w-full pt-10">
                               <div className="flex items-center gap-2 text-[12px] font-bold text-gray-300">
                                 <Users className="w-4 h-4" />
                                 {req.helperIds.length} interested
                               </div>
                               <button className="bg-gray-50 text-[#141414] px-6 py-3 rounded-2xl text-[13px] font-bold group-hover:bg-[#141414] group-hover:text-white transition-all flex items-center gap-2 shadow-sm">
                                 Details <ChevronRight className="w-4 h-4" />
                               </button>
                            </div>
                          </div>
                        </div>
                        {/* Interactive status bar */}
                        <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-emerald-500/10 group-hover:bg-emerald-500 transition-colors" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
                
                {filteredRequests.length === 0 && !loading && (
                  <div className="py-20 text-center space-y-4">
                    <p className="text-4xl font-bold text-gray-300">No requests found</p>
                    <p className="text-gray-400">Try adjusting your filters or create a new request.</p>
                  </div>
                )}
              </AnimatePresence>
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

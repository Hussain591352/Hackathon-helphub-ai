import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useUser } from './contexts/UserContext';
import AuthPage from './pages/Auth';
import OnboardingPage from './pages/Onboarding';
import CreateRequestPage from './pages/CreateRequest';
import ExplorePage from './pages/Explore';
import RequestDetailPage from './pages/RequestDetail';
import MessagesPage from './pages/Messages';
import LeaderboardPage from './pages/Leaderboard';
import DashboardPage from './pages/Dashboard';
import ProfilePage from './pages/Profile';

// Pages - We will build these core by core
const Home = () => (
  <div className="min-h-screen pt-32 pb-20 px-6">
    <div className="max-w-7xl mx-auto space-y-20">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
        <div className="space-y-10 flex-1">
          <div className="space-y-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#141414]/40">SMIT Grand Coding Night 2026</p>
            <h1 className="text-7xl md:text-[100px] font-extrabold tracking-tighter text-[#141414] leading-[0.88] max-w-3xl">
              Find help faster.<br />
              Become help that <br />
              <span className="text-[#141414]/90">matters.</span>
            </h1>
            <p className="max-w-xl text-lg text-gray-400 font-medium leading-relaxed">
              HelpHub AI is a community-powered support network for students, mentors, creators, and builders. 
              Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/auth">
              <button className="bg-[#1d8f76] text-white px-8 py-4 rounded-3xl font-bold transition-all active:scale-95 shadow-xl shadow-emerald-900/10 hover:bg-[#1a7d67]">
                Open product demo
              </button>
            </Link>
            <Link to="/requests/create">
              <button className="bg-white text-[#141414] px-8 py-4 rounded-3xl font-bold transition-all active:scale-95 border border-[#141414]/5 hover:bg-gray-50">
                Post a request
              </button>
            </Link>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
            {[
              { label: "Members", value: "384+", sub: "Students, mentors, and helpers in the loop." },
              { label: "Requests", value: "72+", sub: "Support posts shared across learning journeys." },
              { label: "Solved", value: "69+", sub: "Problems resolved through fast community action." }
            ].map((stat, i) => (
              <div key={i} className="bg-white/60 backdrop-blur-sm p-6 rounded-[32px] border border-white/40 shadow-sm">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-4">{stat.label}</p>
                <p className="text-4xl font-extrabold text-[#141414] mb-2">{stat.value}</p>
                <p className="text-[11px] text-gray-400 leading-tight font-medium">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="w-full lg:w-[440px] bg-[#141414] rounded-[48px] p-10 text-white relative overflow-hidden flex flex-col justify-between shadow-2xl">
          {/* Decorative Sun */}
          <div className="absolute top-8 right-8 w-16 h-16 bg-[#FCD34D] rounded-full shadow-[0_0_60px_rgba(252,211,77,0.4)]" />
          
          <div className="space-y-8 relative z-10">
            <div className="space-y-1">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#1d8f76]">Live product feel</p>
              <h2 className="text-5xl font-extrabold leading-[0.9] tracking-tight">More than a form.<br />More like an ecosystem.</h2>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed font-medium">A polished multi-page experience inspired by product platforms, with trust scores, contribution signals, notifications, and leaderboard momentum built directly in HTML, CSS, JavaScript, and LocalStorage.</p>
            
            <div className="space-y-4">
              {[
                { title: "AI request intelligence", desc: "Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots." },
                { title: "Community trust graph", desc: "Badges, helper rankings, trust score boosts, and visible contribution history." },
                { title: "100%", desc: "Top trust score currently active across the sample mentor network." }
              ].map((item, i) => (
                <div key={i} className="p-5 bg-white/5 rounded-[32px] border border-white/5 group transition-colors hover:bg-white/10">
                  <p className="font-bold text-[13px] mb-1">{item.title}</p>
                  <p className="text-[12px] text-gray-500 font-medium leading-snug">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Flows Section */}
      <div className="space-y-10 pt-20">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#1d8f76]">Core Flow</p>
            <h2 className="text-5xl font-extrabold tracking-tight text-[#141414]">From struggling alone to solving together</h2>
          </div>
          <Link to="/onboarding">
            <button className="bg-white px-6 py-3 rounded-full text-sm font-bold border border-[#141414]/5 shadow-sm hover:bg-gray-50 transition-all">Try onboarding AI</button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[#141414]">
          <div className="bg-[#white] p-10 rounded-[48px] border border-white space-y-4 shadow-sm">
            <h3 className="text-xl font-bold">Ask for help clearly</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.</p>
          </div>
          <div className="bg-[#white] p-10 rounded-[48px] border border-white space-y-4 shadow-sm">
            <h3 className="text-xl font-bold">Discover the right people</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens.</p>
          </div>
          <div className="bg-[#white] p-10 rounded-[48px] border border-white space-y-4 shadow-sm">
            <h3 className="text-xl font-bold">Track real contribution</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">Trust scores, badges, solved requests, and rankings help the community recognize meaningful support.</p>
          </div>
        </div>
      </div>
      
      {/* Featured Requests Section */}
      <div className="space-y-10 pt-20">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#1d8f76]">Featured Requests</p>
            <h2 className="text-5xl font-extrabold tracking-tight text-[#141414]">Community problems currently in motion</h2>
          </div>
          <Link to="/explore">
            <button className="bg-white px-6 py-3 rounded-full text-sm font-bold border border-[#141414]/5 shadow-sm hover:bg-gray-50 transition-all">View full feed</button>
          </Link>
        </div>
        
        {/* Placeholder for real feed but with a styled grid like in image 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white p-10 rounded-[48px] border border-white space-y-6 shadow-sm relative overflow-hidden">
             <div className="flex gap-2">
               <span className="px-3 py-1 bg-emerald-100 text-[#1d8f76] text-[10px] font-bold rounded-full">Web Development</span>
               <span className="px-3 py-1 bg-red-50 text-red-500 text-[10px] font-bold rounded-full">High</span>
               <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-bold rounded-full">Solved</span>
             </div>
             <div className="space-y-2">
                <h4 className="text-xl font-bold">Need help</h4>
                <p className="text-sm text-gray-400">help needed</p>
             </div>
             <div className="flex justify-between items-center pt-4">
                <div className="space-y-0.5">
                   <p className="text-sm font-bold">Ayesha Khan</p>
                   <p className="text-[10px] text-gray-400 font-medium">Karachi • 1 helper interested</p>
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-2xl text-[10px] font-bold">Open details</div>
             </div>
           </div>

           <div className="bg-white p-10 rounded-[48px] border border-white space-y-6 shadow-sm relative overflow-hidden">
             <div className="flex gap-2">
               <span className="px-3 py-1 bg-emerald-100 text-[#1d8f76] text-[10px] font-bold rounded-full">Web Development</span>
               <span className="px-3 py-1 bg-red-50 text-red-500 text-[10px] font-bold rounded-full">High</span>
               <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-bold rounded-full">Solved</span>
             </div>
             <div className="space-y-2">
                <h4 className="text-xl font-bold">Need help making my portfolio responsive before demo day</h4>
                <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.</p>
             </div>
             <div className="flex justify-between items-center pt-4">
                <div className="space-y-0.5">
                   <p className="text-sm font-bold">Sara Noor</p>
                   <p className="text-[10px] text-gray-400 font-medium">Karachi • 1 helper interested</p>
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-2xl text-[10px] font-bold">Open details</div>
             </div>
           </div>

           <div className="bg-white p-10 rounded-[48px] border border-white space-y-6 shadow-sm relative overflow-hidden">
             <div className="flex gap-2">
               <span className="px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-bold rounded-full">Design</span>
               <span className="px-3 py-1 bg-orange-50 text-orange-500 text-[10px] font-bold rounded-full">Medium</span>
               <span className="px-3 py-1 bg-emerald-50 text-emerald-500 text-[10px] font-bold rounded-full">Open</span>
             </div>
             <div className="space-y-2">
                <h4 className="text-xl font-bold">Looking for Figma feedback on a volunteer event poster</h4>
                <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.</p>
             </div>
             <div className="flex justify-between items-center pt-4">
                <div className="space-y-0.5">
                   <p className="text-sm font-bold">Ayesha Khan</p>
                   <p className="text-[10px] text-gray-400 font-medium">Lahore • 1 helper interested</p>
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-2xl text-[10px] font-bold">Open details</div>
             </div>
           </div>
        </div>
      </div>
      
      <div className="text-center py-20 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
        HelpHub AI is built as a premium-feel, multi-page community support product using HTML, CSS, JavaScript, and LocalStorage.
      </div>
    </div>
  </div>
);

const Navbar = () => {
  const { user, profile } = useUser();
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-4 flex justify-center bg-white/70 backdrop-blur-xl border-b border-[#141414]/5">
      <div className="w-full max-w-7xl flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[14px] bg-[#1d8f76] flex items-center justify-center text-white font-black text-xl">H</div>
          <span className="font-bold text-[#141414] text-lg tracking-tight">HelpHub AI</span>
        </Link>
        
        {/* Center Nav Links */}
        <div className="hidden lg:flex items-center gap-2">
          <Link to="/" className={cn("px-5 py-2 rounded-full text-[14px] font-medium transition-all", isActive("/") ? "bg-[#1d8f761a] text-[#1d8f76]" : "text-gray-500 hover:text-gray-900")}>Home</Link>
          <Link to="/explore" className={cn("px-5 py-2 rounded-full text-[14px] font-medium transition-all", isActive("/explore") ? "bg-[#1d8f761a] text-[#1d8f76]" : "text-gray-500 hover:text-gray-900")}>Explore</Link>
          <Link to="/leaderboard" className={cn("px-5 py-2 rounded-full text-[14px] font-medium transition-all", isActive("/leaderboard") ? "bg-[#1d8f761a] text-[#1d8f76]" : "text-gray-500 hover:text-gray-900")}>Leaderboard</Link>
          <Link to="/dashboard" className={cn("px-5 py-2 rounded-full text-[14px] font-medium transition-all", isActive("/dashboard") ? "bg-[#1d8f761a] text-[#1d8f76]" : "text-gray-500 hover:text-gray-900")}>AI Center</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center px-6 py-2.5 bg-white rounded-full border border-gray-100 shadow-sm">
             <span className="text-[13px] font-medium text-gray-400">Live community signals</span>
          </div>
          <Link to={user ? "/profile" : "/auth"}>
            <button className="bg-[#1d8f76] text-white px-7 py-3 rounded-full text-[14px] font-bold transition-all hover:bg-[#1a7d67] active:scale-95 shadow-lg shadow-emerald-500/10">
              {user ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">{user.displayName?.[0] || profile?.name?.[0] || 'U'}</div>
                  <span>Profile</span>
                </div>
              ) : "Join the platform"}
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen pt-32 px-6 flex flex-col items-center justify-center text-center">
    <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
    <p className="text-gray-500">This feature is coming in the next build core.</p>
    <Link to="/" className="mt-8 text-[#009383] font-semibold hover:underline">Go back home</Link>
  </div>
);

export default function App() {
  const { user, loading } = useUser();

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#f5f5f0]">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-12 h-12 rounded-2xl bg-[#009383] shadow-xl shadow-emerald-500/20"
      />
    </div>
  );

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f5f5f0] text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <Home />
              </motion.div>
            } />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/requests/:requestId" element={<RequestDetailPage />} />
            <Route path="/requests/create" element={<CreateRequestPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </AnimatePresence>

        {/* Global background decoration */}
        <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100/50 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-50/50 rounded-full blur-[120px]" />
        </div>
      </div>
    </BrowserRouter>
  );
}

// Utility to merge classes
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

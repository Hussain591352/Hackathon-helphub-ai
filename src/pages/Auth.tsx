import React, { useState } from 'react';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../services/firebase';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { LogIn, Github, Mail, Lock, UserPlus } from 'lucide-react';

export default function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      navigate('/onboarding');
    } catch (error: any) {
      console.error('Login error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/onboarding');
    } catch (error: any) {
      console.error('Auth error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 sm:p-12">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-[48px] shadow-2xl bg-white border border-white min-h-[800px]">
        
        {/* Left Pane - Form & Demo Profiles */}
        <div className="p-12 lg:p-20 flex flex-col justify-between space-y-12">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 bg-emerald-50 text-[#1d8f76] px-4 py-2 rounded-full w-fit">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest">Join the platform</span>
              </div>
              <h1 className="text-5xl font-extrabold tracking-tighter text-[#141414] leading-[0.9]">
                Let's get you set up <br />
                with a profile.
              </h1>
            </div>

            <div className="space-y-8">
              <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100 w-fit">
                <button 
                  onClick={() => setMode('login')}
                  className={cn("px-8 py-2.5 rounded-xl text-[12px] font-extrabold uppercase tracking-tight transition-all", mode === 'login' ? "bg-white shadow-sm text-[#141414]" : "text-gray-400 hover:text-gray-600")}
                >
                  Login
                </button>
                <button 
                  onClick={() => setMode('signup')}
                  className={cn("px-8 py-2.5 rounded-xl text-[12px] font-extrabold uppercase tracking-tight transition-all", mode === 'signup' ? "bg-white shadow-sm text-[#141414]" : "text-gray-400 hover:text-gray-600")}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleEmailAuth} className="space-y-6 max-w-md">
                <div className="space-y-4">
                  <div className="relative group">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-[#1d8f76] transition-colors" />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-50 border-none rounded-3xl py-5 pl-14 pr-6 text-sm font-bold text-[#141414] focus:ring-2 focus:ring-[#1d8f76]/20 transition-all placeholder:text-gray-300"
                      required
                    />
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-[#1d8f76] transition-colors" />
                    <input 
                      type="password" 
                      placeholder="Password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-50 border-none rounded-3xl py-5 pl-14 pr-6 text-sm font-bold text-[#141414] focus:ring-2 focus:ring-[#1d8f76]/20 transition-all placeholder:text-gray-300"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#141414] text-white py-5 rounded-[24px] font-extrabold text-sm transition-all hover:bg-black active:scale-95 flex items-center justify-center gap-3 shadow-xl shadow-black/10"
                >
                  {loading ? 'Processing...' : mode === 'login' ? <><LogIn className="w-5 h-5" /> Sign In</> : <><UserPlus className="w-5 h-5" /> Create Account</>}
                </button>
              </form>

              <div className="space-y-6 max-w-md">
                <div className="relative py-2 flex items-center gap-4">
                  <div className="flex-1 h-[1px] bg-gray-100"></div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-300 font-extrabold">Quick demo access</span>
                  <div className="flex-1 h-[1px] bg-gray-100"></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button onClick={handleGoogleLogin} className="flex items-center gap-3 p-4 rounded-[24px] border border-gray-100 hover:bg-gray-50 transition-all text-left">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-[#1d8f76] font-bold text-sm">A</div>
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-extrabold text-[#141414]">Ayesha Khan</p>
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Need Help</p>
                    </div>
                  </button>
                  <button onClick={handleGoogleLogin} className="flex items-center gap-3 p-4 rounded-[24px] border border-gray-100 hover:bg-gray-50 transition-all text-left">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">S</div>
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-extrabold text-[#141414]">Sara Noor</p>
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Can Help</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-[10px] text-gray-300 uppercase tracking-widest font-extrabold">
            HelpHub AI • Real-time Community Platform • 2026
          </div>
        </div>

        {/* Right Pane - Visual Section like Image 3 */}
        <div className="hidden lg:block bg-[#141414] relative overflow-hidden">
          <img 
            src="https://picsum.photos/seed/collaboration/1200/1600" 
            alt="Community Collaboration"
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          {/* Glass Overlay with Stats */}
          <div className="absolute inset-x-8 bottom-8 p-10 bg-white/10 backdrop-blur-3xl rounded-[40px] border border-white/10 space-y-6">
            <h3 className="text-4xl font-extrabold text-white tracking-tight leading-[1] max-w-sm">
              More than a tool. <br />
              It's where you grow.
            </h3>
            <p className="text-gray-300 text-sm font-medium leading-relaxed max-w-md">
              A premium product experience built for Pakistan's growing tech community. Connect, collaborate, and build your reputation through real-time impact signals.
            </p>
            <div className="flex gap-4 pt-4 border-t border-white/10">
               <div className="space-y-1">
                 <p className="text-white font-extrabold text-xl">384+</p>
                 <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Members</p>
               </div>
               <div className="w-[1px] h-10 bg-white/10" />
               <div className="space-y-1">
                 <p className="text-white font-extrabold text-xl">72+</p>
                 <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Daily Requests</p>
               </div>
            </div>
          </div>
          
          {/* Decorative Gradient */}
          <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-emerald-500/10 rounded-full blur-[120px] -mr-40 -mt-40" />
          <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[140px] -ml-40 -mb-40" />
        </div>

      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

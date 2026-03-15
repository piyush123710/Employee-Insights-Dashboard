import React, { useState } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { useAuth } from '../context/AuthContext';
    import { Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
    
    const Login = () => {
      const [username, setUsername] = useState('');
      const [password, setPassword] = useState('');
      const [error, setError] = useState('');
      const { login } = useAuth();
      const navigate = useNavigate();
    
      const handleSubmit = (e) => {
        e.preventDefault();
        // Credentials: Username: testuser | Password: Test123
        if (username === 'testuser' && password === 'Test123') {
          login({ username });
          navigate('/list');
        } else {
          setError('Invalid username or password');
        }
      };
    
      return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 selection:bg-primary-500/30 overflow-hidden relative font-sans">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-dot-pattern z-0 opacity-20"></div>
      
      {/* Moving Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/20 blur-[150px] rounded-full animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] rounded-full animate-float" style={{ animationDelay: '-3s' }}></div>
      <div className="absolute top-[20%] right-[10%] w-32 h-32 bg-purple-600/10 blur-[80px] rounded-full animate-pulse-slow"></div>

      <div className="w-full max-w-[440px] relative z-10 animate-fade-in scale-95 opacity-0 [animation-fill-mode:forwards]">
        {/* Main Card */}
        <div className="glass rounded-[3rem] p-12 shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/5 via-transparent to-transparent opacity-50"></div>
          
          <div className="relative z-20">
            <div className="text-center mb-12">
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-primary-600/30 blur-2xl rounded-full scale-110 group-hover:scale-125 transition-transform duration-700"></div>
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-800 rounded-[2rem] flex items-center justify-center relative z-10 shadow-2xl rotate-3 group-hover:rotate-0 transition-all duration-500 border border-white/20">
                   <Lock className="text-white w-10 h-10 drop-shadow-lg" />
                </div>
              </div>
              
              <h1 className="text-5xl font-black text-white mb-3 tracking-tighter shimmer-text">
                INSIGHTER
              </h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.4em] opacity-60">
                Cognitive Intelligence Hub
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-primary-500 uppercase tracking-[0.3em] ml-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></span>
                  Authorized Identity
                </label>
                <div className="relative group/input">
                  <div className="absolute inset-0 bg-primary-500/0 group-focus-within/input:bg-primary-500/5 rounded-3xl transition-all duration-300"></div>
                  <User className="absolute left-6 top-5 text-slate-500 w-5 h-5 group-focus-within/input:text-primary-400 transition-colors z-10" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-900/40 border border-white/5 rounded-3xl py-5 pl-14 pr-6 text-white focus:outline-none focus:border-primary-500/30 transition-all font-mono text-sm placeholder:text-slate-700 relative z-0 shadow-[inset_0_2px_10px_rgba(0,0,0,0.3)]"
                    placeholder="Enter Identity..."
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-4">
                  Access Protocol
                </label>
                <div className="relative group/input">
                  <div className="absolute inset-0 bg-primary-500/0 group-focus-within/input:bg-primary-500/5 rounded-3xl transition-all duration-300"></div>
                  <Lock className="absolute left-6 top-5 text-slate-500 w-5 h-5 group-focus-within/input:text-primary-400 transition-colors z-10" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900/40 border border-white/5 rounded-3xl py-5 pl-14 pr-6 text-white focus:outline-none focus:border-primary-500/30 transition-all text-sm placeholder:text-slate-700 relative z-0 shadow-[inset_0_2px_10px_rgba(0,0,0,0.3)]"
                    placeholder="Input Access Token..."
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-4 text-red-400 bg-red-400/5 p-5 rounded-3xl border border-red-400/20 animate-shake">
                  <AlertCircle className="w-6 h-6 shrink-0" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest mb-0.5">Security Alert</p>
                    <p className="text-xs font-semibold">{error}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-black py-5 rounded-3xl shadow-[0_20px_40px_rgba(30,64,175,0.3)] transform transition-all active:scale-[0.97] uppercase tracking-[0.2em] text-sm relative overflow-hidden group/btn"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  Activate Sync
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1.5 transition-transform" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
              </button>
            </form>
            
            <div className="mt-12 pt-10 border-t border-white/5 flex flex-col items-center gap-6">
              <div className="flex items-center gap-2 group/status cursor-help">
                 <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500/40"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500/20"></div>
                 </div>
                 <span className="text-[9px] text-slate-600 font-black uppercase tracking-[0.3em] group-hover:text-primary-500 transition-colors">Quantum Encryption Enabled</span>
              </div>
              
              <p className="text-[10px] text-slate-700 font-bold group-hover:text-slate-500 transition-colors">
                TRUSTED BY <span className="text-slate-500">INDIGO GLOBAL SYSTEMS</span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Footer Meta */}
        <div className="mt-8 flex justify-between px-6">
          <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">v4.2.0-PROD</span>
          <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">© 2026 INSIGHTER CORE</span>
        </div>
      </div>
    </div>
  );
    };
    
    export default Login;

import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Users, PieChart, LogOut, ShieldCheck, ChevronDown, Bell, Search } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
        <div className="flex items-center gap-10">
          <Link to="/list" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-900/40 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-xl tracking-tighter leading-none">INSIGHTER</span>
              <span className="text-[10px] font-bold text-primary-500 tracking-[0.3em] leading-none mt-1">CORE SYSTEMS</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-2">
            <NavLink to="/list" icon={<Users className="w-4 h-4" />} label="Employee Directory" active={location.pathname === '/list'} />
            <NavLink to="/analytics" icon={<PieChart className="w-4 h-4" />} label="Market Analytics" active={location.pathname === '/analytics'} />
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 border-r border-white/10 pr-6">
            <button className="text-slate-500 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full border-2 border-slate-950"></span>
            </button>
            <button className="text-slate-500 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>

          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 p-1.5 pr-3 hover:bg-white/5 rounded-2xl transition-all group"
            >
              <div className="w-8 h-8 bg-gradient-to-tr from-slate-800 to-slate-700 rounded-xl flex items-center justify-center text-xs font-black text-primary-400 border border-white/10 group-hover:border-primary-500/50 transition-colors shadow-inner">
                {user?.username?.[0]?.toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-white leading-none">{user?.username}</p>
                <p className="text-[10px] text-slate-500 font-medium leading-none mt-1">Administrator</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-600 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-56 glass rounded-2xl border border-white/10 shadow-2xl z-20 overflow-hidden animate-fade-in origin-top-right">
                  <div className="p-4 border-b border-white/5">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Account</p>
                    <p className="text-sm font-medium text-white">{user?.username}@enterprise.com</p>
                  </div>
                  <div className="p-2">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all group"
                    >
                      <LogOut className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      Sign Out Session
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label, active }) => {
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all relative group ${
        active 
          ? 'text-primary-400' 
          : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <span className={`${active ? 'scale-110' : 'group-hover:scale-110'} transition-transform duration-300`}>
        {icon}
      </span>
      {label}
      {active && (
        <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-gradient-to-r from-primary-500 to-transparent rounded-full shadow-[0_0_8px_rgba(14,165,233,0.5)]"></span>
      )}
    </Link>
  );
};

export default Navbar;

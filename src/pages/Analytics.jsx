import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../components/UI/Navbar';
import SalaryChart from '../components/Charts/SalaryChart';
import CityMap from '../components/Map/CityMap';
import { fetchEmployeeData } from '../services/api';
import { BarChart3, Globe2, FileCheck, Calendar, Clock, ArrowRight, Loader2, ShieldCheck, ArrowRight as ArrowRightIcon } from 'lucide-react';

const Analytics = () => {
  const [data, setData] = useState([]);
  const [auditRecords, setAuditRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        const result = await fetchEmployeeData();
        const employees = Array.isArray(result) ? result : (result.data || []);
        setData(employees);

        const savedRecords = JSON.parse(localStorage.getItem('audit_records') || '{}');
        setAuditRecords(Object.values(savedRecords).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const filteredData = useMemo(() => {
    if (!selectedCity) return data;
    return data.filter(emp => emp.city === selectedCity);
  }, [data, selectedCity]);

  const stats = useMemo(() => {
    if (!filteredData.length) return { total: 0, avgSalary: 0, cities: 0 };
    const totalSalary = filteredData.reduce((sum, emp) => sum + Number(emp.salary || 0), 0);
    const cities = new Set(filteredData.map(emp => emp.city)).size;
    return {
      total: filteredData.length,
      avgSalary: Math.round(totalSalary / filteredData.length),
      cities: cities
    };
  }, [filteredData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-white tracking-tighter shimmer-text">
              Intelligence Dashboard
            </h1>
            <p className="text-slate-400 font-medium text-sm">Real-time workforce distribution and identity verification logs</p>
          </div>
          
          <div className="flex items-center gap-3">
            {selectedCity && (
              <button 
                onClick={() => setSelectedCity(null)}
                className="group flex items-center gap-2 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl border border-primary-500/20 transition-all active:scale-95"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></div>
                Filtering: {selectedCity}
                <span className="ml-1 text-primary-600 group-hover:text-primary-400 transition-colors">✕</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 bg-slate-900/50 px-4 py-2.5 rounded-xl border border-white/5 uppercase tracking-widest shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500/50"></span>
              Synchronized
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title={selectedCity ? `${selectedCity} Personnel` : "Total Workforce"} 
            value={stats.total.toLocaleString()} 
            icon={<Globe2 className="w-5 h-5 text-blue-400" />} 
            trend={selectedCity ? null : "+12%"}
          />
          <StatCard 
            title="Avg. Regional Salary" 
            value={`$${stats.avgSalary.toLocaleString()}`} 
            icon={<BarChart3 className="w-5 h-5 text-emerald-400" />} 
            trend="+3.4%"
          />
          <StatCard 
            title="Active Jurisdictions" 
            value={stats.cities.toString()} 
            icon={<ShieldCheck className="w-5 h-5 text-purple-400" />} 
            trend={selectedCity ? "Focused" : "Global"}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Charts area */}
          <div className="lg:col-span-8 space-y-8">
            <SalaryChart 
              data={data} 
              selectedCity={selectedCity} 
              onSelectCity={setSelectedCity} 
            />
            <div className="h-[500px] relative overflow-hidden rounded-3xl border border-white/5 shadow-2xl glass group">
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none z-10"></div>
               <CityMap 
                data={data} 
                selectedCity={selectedCity} 
                onSelectCity={setSelectedCity} 
               />
               <div className="absolute top-6 left-6 z-20 pointer-events-none">
                  <div className="bg-slate-950/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl">
                    <h4 className="text-[10px] font-black text-primary-400 uppercase tracking-[0.2em] mb-1">Spatial Density</h4>
                    <p className="text-white text-xs font-bold">{selectedCity ? `Isolation: ${selectedCity}` : 'Global Workforce Map'}</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Audit Trail sidebar */}
          <div className="lg:col-span-4 flex flex-col h-full">
            <div className="glass rounded-3xl p-6 flex-1 flex flex-col min-h-0 shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-600/5 blur-[100px] group-hover:bg-primary-600/10 transition-colors duration-700"></div>
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <h3 className="text-xl font-black text-white flex items-center gap-2 tracking-tighter">
                    <FileCheck className="w-5 h-5 text-primary-400" />
                    Audit Trail
                  </h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Verification Logs</p>
                </div>
                <div className="px-3 py-1 bg-primary-500/10 text-primary-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-primary-500/20 shadow-inner">
                  Enforced
                </div>
              </div>

              {auditRecords.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-10 border border-white/5 rounded-3xl bg-slate-950/30 backdrop-blur-sm">
                  <div className="w-20 h-20 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 border border-white/5 shadow-2xl">
                    <Clock className="w-10 h-10 text-slate-700" />
                  </div>
                  <h4 className="text-white font-bold mb-2">No Active Records</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed italic">System waiting for employee<br/>identity verification logs...</p>
                </div>
              ) : (
                <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
                  {auditRecords.map((record, idx) => (
                    <div key={idx} className="bg-slate-950/40 border border-white/5 rounded-2xl p-5 group/card hover:bg-slate-900/60 hover:border-primary-500/30 transition-all duration-300 shadow-xl">
                       <div className="flex items-center justify-between mb-4 text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">
                        <div className="flex items-center gap-2 text-primary-500/80">
                          <div className="w-1 h-1 rounded-full bg-primary-500 animate-pulse"></div>
                          {new Date(record.timestamp).toLocaleDateString()}
                        </div>
                        <div className="bg-white/5 px-2 py-0.5 rounded-md">{new Date(record.timestamp).toLocaleTimeString()}</div>
                      </div>
                      
                      <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden mb-5 border border-white/5 relative shadow-inner group/img">
                        <img 
                          src={record.mergedImage} 
                          alt="Audit Certificate" 
                          className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-1000" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover/card:opacity-40 transition-opacity"></div>
                        <div className="absolute bottom-3 left-3 flex items-center gap-2">
                           <div className="w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center border border-white/20 shadow-lg">
                             <ShieldCheck className="w-3.5 h-3.5 text-white" />
                           </div>
                           <span className="text-[10px] font-black text-white uppercase tracking-widest drop-shadow-md">Verified Asset</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Authenticated Employee</p>
                          <p className="text-lg font-black text-white tracking-tight group-hover/card:text-primary-400 transition-colors">{record.name}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center border border-white/5 shadow-2xl group-hover/card:border-primary-500/50 transition-colors">
                           <ArrowRight className="w-5 h-5 text-slate-600 group-hover/card:text-primary-400 group-hover/card:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend }) => (
  <div className="glass p-7 rounded-[2.5rem] relative overflow-hidden group shadow-2xl hover:shadow-primary-500/10 transition-all border-white/5">
    <div className="absolute top-0 right-0 w-40 h-40 bg-primary-600/5 blur-3xl -mr-20 -mt-20 group-hover:bg-primary-600/15 transition-all duration-700"></div>
    <div className="flex items-center justify-between mb-6">
      <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">{title}</span>
      <div className="p-3 bg-slate-950/50 rounded-2xl border border-white/5 shadow-inner group-hover:border-primary-500/30 transition-colors">
        {icon}
      </div>
    </div>
    <div className="text-4xl font-black text-white tracking-tighter transition-transform group-hover:scale-105 duration-500 origin-left mb-6">{value}</div>
    <div className="flex items-center gap-3">
      <div className="h-1.5 flex-1 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full w-2/3 bg-gradient-to-r from-primary-600 to-primary-400 rounded-full group-hover:w-full transition-all duration-1000"></div>
      </div>
      {trend && (
        <span className={`text-[10px] font-black uppercase tracking-wider ${trend.startsWith('+') ? 'text-green-500' : trend === 'Global' || trend === 'Focused' ? 'text-primary-400' : 'text-slate-500'}`}>
          {trend}
        </span>
      )}
    </div>
  </div>
);

export default Analytics;

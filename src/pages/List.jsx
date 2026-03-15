import React, { useState, useEffect } from 'react';
import { fetchEmployeeData } from '../services/api';
import VirtualizedGrid from '../components/Grid/VirtualizedGrid';
import GridRow from '../components/Grid/GridRow';
import GridHeader from '../components/Grid/GridHeader';
import Navbar from '../components/UI/Navbar';
import { Loader2, Search, Filter, Download } from 'lucide-react';

const List = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await fetchEmployeeData();
        // Assuming the API returns an array or an object with a data property
        const employees = Array.isArray(result) ? result : (result.data || []);
        setData(employees);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredData = data.filter(emp => 
    emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary-500/30">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)] flex flex-col animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Employee Directory
            </h1>
            <p className="text-slate-400 mt-2 font-medium">Real-time workforce intelligence and performance tracking</p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-primary-400 transition-colors" />
              <input 
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 w-72 transition-all"
              />
            </div>
            <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-400 transition-colors">
              <Filter className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-primary-900/20 active:scale-95">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
              <p className="text-slate-500 font-medium">Fetching dataset...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl text-center max-w-md">
              <h3 className="text-red-400 font-bold text-lg mb-2">Connection Error</h3>
              <p className="text-slate-400 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-red-500 hover:bg-red-400 text-white rounded-lg font-medium transition-colors"
              >
                Retry Connection
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0">
            <GridHeader />
            <div className="flex-1 min-h-0">
              <VirtualizedGrid data={filteredData} rowHeight={60}>
                {(employee, index) => (
                  <GridRow key={employee.id || index} employee={employee} index={index} />
                )}
              </VirtualizedGrid>
            </div>
            <div className="py-4 text-xs text-slate-500 flex justify-between items-center border-t border-slate-900 mt-2">
              <p>Showing {filteredData.length} of {data.length} records</p>
              <p>Custom Virtualization Active (Overscan: 10)</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default List;

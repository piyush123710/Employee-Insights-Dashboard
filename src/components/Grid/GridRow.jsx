import React from 'react';
import { useNavigate } from 'react-router-dom';

const GridRow = ({ employee, index }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/details/${employee.id}`)}
      className="flex items-center px-6 py-4 glass-hover border-b border-slate-800/50 cursor-pointer transition-all group"
      style={{ height: '60px' }}
    >
      <div className="w-12 font-mono text-slate-500 text-xs group-hover:text-primary-400 transition-colors">#{employee.id}</div>
      <div className="flex-1 font-semibold text-slate-200 group-hover:text-white transition-colors">{employee.name}</div>
      <div className="flex-1 text-slate-400 text-sm">{employee.designation}</div>
      <div className="flex-1 text-slate-500 text-sm flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
        {employee.city}
      </div>
      <div className="w-32 text-right font-mono text-primary-400 font-bold tracking-tight">
        ${employee.salary?.toLocaleString()}
      </div>
    </div>
  );
};

export default GridRow;

import React from 'react';

const GridHeader = () => {
  return (
    <div className="flex items-center px-6 py-3 bg-slate-900 border-b border-slate-800 rounded-t-2xl">
      <div className="w-12 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">ID</div>
      <div className="flex-1 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Full Name</div>
      <div className="flex-1 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Position</div>
      <div className="flex-1 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Location</div>
      <div className="w-32 text-right text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Annual Salary</div>
    </div>
  );
};

export default GridHeader;

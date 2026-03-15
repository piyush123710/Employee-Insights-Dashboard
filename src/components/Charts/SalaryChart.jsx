import React, { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';

const SalaryChart = ({ data, selectedCity, onSelectCity }) => {
  const [hoveredBar, setHoveredBar] = React.useState(null);

  // Aggregate data: Salary Distribution per City
  const cityData = useMemo(() => {
    const counts = {};
    data.forEach(emp => {
      const city = emp.city || 'Unknown';
      if (!counts[city]) {
        counts[city] = { total: 0, count: 0 };
      }
      counts[city].total += Number(emp.salary || 0);
      counts[city].count += 1;
    });

    return Object.entries(counts)
      .map(([city, stats]) => ({
        city,
        avgSalary: stats.total / stats.count,
        count: stats.count
      }))
      .sort((a, b) => b.avgSalary - a.avgSalary);
  }, [data]);

  const width = 800;
  const height = 400;
  const padding = 60;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxSalary = Math.max(...cityData.map(d => d.avgSalary), 1);
  const barWidth = chartWidth / cityData.length * 0.7;
  const gap = (chartWidth / cityData.length) * 0.3;

  return (
    <div className="w-full glass rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden group/chart">
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-600/5 blur-[80px] rounded-full"></div>
      
      <div className="flex items-center justify-between mb-12 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-4 h-4 text-primary-400" />
            <h3 className="text-xl font-black text-white tracking-tight">Market Compensation Index</h3>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Averaged earnings by geographical domain</p>
        </div>
        
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-500"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Value Metric</span>
           </div>
        </div>
      </div>

      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-auto relative z-10"
        style={{ minHeight: '320px' }}
      >
        {/* Y-axis grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((tick, i) => {
          const yPos = padding + chartHeight * (1 - tick);
          return (
            <g key={i} className="opacity-40">
              <line 
                x1={padding} 
                y1={yPos} 
                x2={width - padding} 
                y2={yPos} 
                className="stroke-slate-800" 
                strokeDasharray="4 4"
              />
              <text 
                x={padding - 15} 
                y={yPos} 
                textAnchor="end" 
                alignmentBaseline="middle"
                className="fill-slate-600 text-[10px] font-black font-mono"
              >
                {tick === 0 ? 'BASE' : `${((maxSalary * tick) / 1000).toFixed(0)}K`}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {cityData.map((d, i) => {
          const barHeight = (d.avgSalary / maxSalary) * chartHeight;
          const x = padding + i * (barWidth + gap);
          const y = padding + chartHeight - barHeight;
          const isSelected = selectedCity === d.city;
          const isHovered = hoveredBar === d.city;

          return (
            <g 
              key={d.city} 
              className="cursor-pointer group/bar"
              onClick={() => onSelectCity(isSelected ? null : d.city)}
              onMouseEnter={() => setHoveredBar(d.city)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                className={`transition-all duration-500 rounded-t-lg ${
                  isSelected 
                    ? 'fill-primary-400' 
                    : isHovered 
                    ? 'fill-primary-500' 
                    : 'fill-primary-600/40'
                }`}
                rx="6"
              >
                {isSelected && <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite" />}
              </rect>
              
              <text
                x={x + barWidth / 2}
                y={padding + chartHeight + 25}
                textAnchor="middle"
                className={`text-[9px] font-black uppercase tracking-widest transition-colors ${isSelected ? 'fill-primary-400' : 'fill-slate-600 group-hover/bar:fill-slate-400'}`}
                transform={`rotate(45, ${x + barWidth / 2}, ${padding + chartHeight + 25})`}
              >
                {d.city}
              </text>

              {/* Enhanced Tooltip */}
              {(isHovered || isSelected) && (
                <g className="pointer-events-none animate-fade-in opacity-0 [animation-fill-mode:forwards]" style={{ animationDuration: '0.2s' }}>
                   <rect
                      x={x + barWidth / 2 - 50}
                      y={y - 50}
                      width="100"
                      height="40"
                      rx="12"
                      className="fill-slate-950/90 stroke-white/10"
                   />
                   <text
                      x={x + barWidth / 2}
                      y={y - 32}
                      textAnchor="middle"
                      className="fill-white text-[10px] font-black uppercase tracking-widest"
                   >
                      ${Math.round(d.avgSalary).toLocaleString()}
                   </text>
                   <text
                      x={x + barWidth / 2}
                      y={y - 20}
                      textAnchor="middle"
                      className="fill-primary-500 text-[8px] font-black uppercase tracking-[0.2em]"
                   >
                      {d.count} STAFF
                   </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default SalaryChart;

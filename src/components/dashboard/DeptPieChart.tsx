'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface DeptPieChartProps {
  data: { name: string; count: number; color: string }[];
}

export default function DeptPieChart({ data }: DeptPieChartProps) {
  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg h-full flex flex-col justify-between">
      <div className="mb-2">
        <h3 className="text-base font-bold text-white">Department Headcount</h3>
        <p className="text-xs text-slate-400">Distribution across business units</p>
      </div>

      <div className="h-52 w-full my-auto">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
              dataKey="count"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '0.75rem',
                color: '#f8fafc',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`${value} Staff`, 'Headcount']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend list */}
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
            <span className="text-slate-300 truncate max-w-[90px]">{item.name}</span>
            <span className="text-slate-400 font-semibold ml-auto">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

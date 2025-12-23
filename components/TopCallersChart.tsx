
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { CallerData } from '../types';

interface Props {
  data: CallerData[];
}

const TopCallersChart: React.FC<Props> = ({ data }) => {
  const isDark = document.documentElement.classList.contains('dark');

  // Limit to top 10 for better visualization
  const chartData = [...data].slice(0, 10);

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={chartData} 
          layout="vertical" 
          margin={{ top: 5, right: 30, left: 140, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} />
          <XAxis 
            type="number" 
            stroke={isDark ? "#64748b" : "#94a3b8"} 
            fontSize={10}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            type="category" 
            dataKey="number" 
            stroke={isDark ? "#94a3b8" : "#1e293b"} 
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={130}
            fontWeight="800"
            orientation="left"
          />
          <Tooltip 
            cursor={{fill: isDark ? '#1e293b' : '#f8fafc'}}
            contentStyle={{ 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
              fontSize: '12px',
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              color: isDark ? '#f8fafc' : '#1e293b'
            }}
          />
          <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={32}>
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === 0 ? "#f59e0b" : index < 3 ? "#f97316" : "#fbbf24"} 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopCallersChart;

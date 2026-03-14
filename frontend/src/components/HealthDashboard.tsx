import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface HealthMetric {
  name: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  trend: number;
}

interface HealthDashboardProps {
  metrics: HealthMetric[];
}

const mockHealthData = [
  { time: '6am', heartRate: 72, bloodPressure: 120 },
  { time: '9am', heartRate: 75, bloodPressure: 118 },
  { time: '12pm', heartRate: 78, bloodPressure: 122 },
  { time: '3pm', heartRate: 76, bloodPressure: 120 },
  { time: '6pm', heartRate: 74, bloodPressure: 119 },
  { time: '9pm', heartRate: 71, bloodPressure: 117 },
];

export const HealthDashboard: React.FC<HealthDashboardProps> = ({ metrics }) => {
  const statusColors = {
    normal: 'from-green-400 to-green-600',
    warning: 'from-yellow-400 to-yellow-600',
    critical: 'from-red-400 to-red-600',
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 },
    }),
  };

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5 }}
            className={`glass p-6 rounded-lg bg-gradient-to-br ${statusColors[metric.status]} bg-opacity-10`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-300 text-sm">{metric.name}</p>
                <p className="text-3xl font-bold text-white mt-2">{metric.value}</p>
                <p className="text-gray-400 text-xs mt-1">{metric.unit}</p>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className={`w-12 h-12 rounded-full bg-gradient-to-r ${statusColors[metric.status]} opacity-20`}
              />
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className={`text-sm font-semibold ${metric.trend > 0 ? 'text-red-400' : 'text-green-400'}`}>
                {metric.trend > 0 ? '↑' : '↓'} {Math.abs(metric.trend)}%
              </span>
              <span className="text-gray-500 text-xs">vs. last week</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Heart Rate Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="glass p-6 rounded-lg"
      >
        <h3 className="text-xl font-bold text-white mb-4">Heart Rate Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockHealthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="heartRate"
              stroke="#ec4899"
              strokeWidth={3}
              dot={{ fill: '#ec4899', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Blood Pressure Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="glass p-6 rounded-lg"
      >
        <h3 className="text-xl font-bold text-white mb-4">Blood Pressure Monitoring</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={mockHealthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
              }}
            />
            <Area
              type="monotone"
              dataKey="bloodPressure"
              stroke="#06b6d4"
              fill="rgba(6, 182, 212, 0.2)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

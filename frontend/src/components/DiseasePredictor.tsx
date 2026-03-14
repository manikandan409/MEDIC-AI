import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp } from 'react-icons/fa';

interface DiseasePredictionResult {
  disease: string;
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  confidence: number;
  explanation: string;
}

const mockDiseaseData: DiseasePredictionResult[] = [
  {
    disease: 'Diabetes',
    riskScore: 35,
    riskLevel: 'low',
    confidence: 92,
    explanation: 'Based on blood glucose levels and family history.',
  },
  {
    disease: 'Heart Disease',
    riskScore: 28,
    riskLevel: 'low',
    confidence: 88,
    explanation: 'Considering blood pressure, cholesterol, and lifestyle factors.',
  },
  {
    disease: 'Hypertension',
    riskScore: 42,
    riskLevel: 'medium',
    confidence: 85,
    explanation: 'Elevated blood pressure readings indicate moderate risk.',
  },
  {
    disease: 'Kidney Disease',
    riskScore: 22,
    riskLevel: 'low',
    confidence: 90,
    explanation: 'Kidney function tests show normal values.',
  },
];

const riskTrendData = [
  { month: 'Jan', diabetes: 30, heart: 25, hypertension: 40 },
  { month: 'Feb', diabetes: 32, heart: 26, hypertension: 42 },
  { month: 'Mar', diabetes: 35, heart: 28, hypertension: 40 },
  { month: 'Apr', diabetes: 33, heart: 26, hypertension: 38 },
  { month: 'May', diabetes: 35, heart: 28, hypertension: 42 },
  { month: 'Jun', diabetes: 35, heart: 28, hypertension: 42 },
];

export const DiseasePredictor: React.FC = () => {
  const [selectedDisease, setSelectedDisease] = useState<DiseasePredictionResult | null>(
    mockDiseaseData[0]
  );

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'from-green-400 to-green-600';
      case 'medium':
        return 'from-yellow-400 to-yellow-600';
      case 'high':
        return 'from-red-400 to-red-600';
      default:
        return 'from-gray-400 to-gray-600';
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Disease Risk Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockDiseaseData.map((result, i) => (
          <motion.button
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            onClick={() => setSelectedDisease(result)}
            whileHover={{ scale: 1.02, y: -3 }}
            whileTap={{ scale: 0.98 }}
            className={`glass p-6 rounded-lg cursor-pointer text-left border-2 transition-colors ${
              selectedDisease?.disease === result.disease
                ? 'border-primary-500 bg-primary-600/20'
                : 'border-white/10'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-lg font-bold text-white">{result.disease}</h4>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity }}
                className={`w-10 h-10 rounded-full bg-gradient-to-r ${getRiskColor(result.riskLevel)} opacity-20`}
              />
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-400 mb-1">Risk Score</p>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.riskScore}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full bg-gradient-to-r ${getRiskColor(result.riskLevel)}`}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-sm font-bold text-white">{result.riskScore}%</span>
                  <span
                    className={`text-xs font-bold ${
                      result.riskLevel === 'low'
                        ? 'text-green-400'
                        : result.riskLevel === 'medium'
                        ? 'text-yellow-400'
                        : 'text-red-400'
                    }`}
                  >
                    {result.riskLevel.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-white/10">
                <span className="text-xs text-gray-400">Confidence</span>
                <span className="text-sm font-bold text-primary-400">{result.confidence}%</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Detailed Analysis */}
      {selectedDisease && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-8 rounded-lg"
        >
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">{selectedDisease.disease} Risk Analysis</h3>
            <p className="text-gray-300 flex items-center gap-2">
              <AlertCircle className="text-yellow-400" />
              {selectedDisease.explanation}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white/5 p-4 rounded-lg text-center"
            >
              <p className="text-gray-400 text-sm mb-2">Risk Score</p>
              <p className="text-3xl font-bold text-white">{selectedDisease.riskScore}%</p>
            </motion.div>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 p-4 rounded-lg text-center"
            >
              <p className="text-gray-400 text-sm mb-2">Risk Level</p>
              <p
                className={`text-2xl font-bold ${
                  selectedDisease.riskLevel === 'low'
                    ? 'text-green-400'
                    : selectedDisease.riskLevel === 'medium'
                    ? 'text-yellow-400'
                    : 'text-red-400'
                }`}
              >
                {selectedDisease.riskLevel.toUpperCase()}
              </p>
            </motion.div>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 p-4 rounded-lg text-center"
            >
              <p className="text-gray-400 text-sm mb-2">Confidence</p>
              <p className="text-3xl font-bold text-primary-400">{selectedDisease.confidence}%</p>
            </motion.div>
          </div>

          {/* Recommendations */}
          <div className="bg-white/5 p-6 rounded-lg mb-8">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="text-primary-400" />
              Recommendations
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li>• Schedule a consultation with a specialist</li>
              <li>• Monitor health metrics regularly</li>
              <li>• Maintain a healthy diet and exercise routine</li>
              <li>• Get regular medical check-ups</li>
            </ul>
          </div>
        </motion.div>
      )}

      {/* Risk Trend Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="glass p-6 rounded-lg"
      >
        <h3 className="text-xl font-bold text-white mb-4">Disease Risk Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={riskTrendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="diabetes"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: '#f59e0b', r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="heart"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ fill: '#ef4444', r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="hypertension"
              stroke="#ec4899"
              strokeWidth={2}
              dot={{ fill: '#ec4899', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

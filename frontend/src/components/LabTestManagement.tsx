import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TestTube, Calendar, BarChart3, FileText } from 'react-icons/fa';

interface LabTest {
  id: string;
  name: string;
  category: string;
  price: number;
  sampleType: string;
  turnaroundTime: string;
  description: string;
}

const mockLabTests: LabTest[] = [
  {
    id: '1',
    name: 'Complete Blood Count (CBC)',
    category: 'General Health',
    price: 49.99,
    sampleType: 'Blood',
    turnaroundTime: '24-48 hours',
    description: 'Comprehensive blood analysis including RBC, WBC, and platelets',
  },
  {
    id: '2',
    name: 'Lipid Panel',
    category: 'Cardiovascular',
    price: 59.99,
    sampleType: 'Blood',
    turnaroundTime: '24-48 hours',
    description: 'Measures cholesterol levels and heart disease risk',
  },
  {
    id: '3',
    name: 'Blood Glucose Test',
    category: 'Metabolic',
    price: 29.99,
    sampleType: 'Blood',
    turnaroundTime: '24 hours',
    description: 'Tests blood sugar levels for diabetes screening',
  },
  {
    id: '4',
    name: 'Thyroid Function Test',
    category: 'Hormonal',
    price: 79.99,
    sampleType: 'Blood',
    turnaroundTime: '48 hours',
    description: 'Assesses thyroid health and hormone levels',
  },
];

export const LabTestManagement: React.FC = () => {
  const [selectedTests, setSelectedTests] = useState<LabTest[]>([]);

  const handleSelectTest = (test: LabTest) => {
    if (selectedTests.find((t) => t.id === test.id)) {
      setSelectedTests(selectedTests.filter((t) => t.id !== test.id));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const testVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Tests Available', value: mockLabTests.length, icon: '🔬' },
          { label: 'Tests Selected', value: selectedTests.length, icon: '✓' },
          { label: 'Total Cost', value: `$${selectedTests.reduce((sum, t) => sum + t.price, 0).toFixed(2)}`, icon: '💰' },
          { label: 'Avg Turnaround', value: '24-48h', icon: '⏱️' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-4 rounded-lg text-center"
          >
            <p className="text-3xl mb-2">{stat.icon}</p>
            <p className="text-gray-400 text-xs">{stat.label}</p>
            <p className="text-lg font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Available Tests */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Available Lab Tests</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockLabTests.map((test, i) => (
            <motion.div
              key={test.id}
              custom={i}
              variants={testVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -3 }}
              onClick={() => handleSelectTest(test)}
              className={`glass p-6 rounded-lg cursor-pointer transition-all border-2 ${
                selectedTests.find((t) => t.id === test.id)
                  ? 'border-primary-500 bg-primary-600/20'
                  : 'border-white/10 hover:border-primary-500'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">{test.name}</h4>
                  <p className="text-primary-400 text-sm">{test.category}</p>
                </div>
                <motion.input
                  type="checkbox"
                  checked={!!selectedTests.find((t) => t.id === test.id)}
                  onChange={() => {}}
                  className="w-5 h-5 cursor-pointer"
                />
              </div>

              <p className="text-gray-300 text-sm mb-4">{test.description}</p>

              <div className="space-y-2 text-sm text-gray-400 mb-4">
                <p className="flex items-center gap-2">
                  <TestTube size={14} />
                  {test.sampleType}
                </p>
                <p className="flex items-center gap-2">
                  <Calendar size={14} />
                  {test.turnaroundTime}
                </p>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <p className="text-2xl font-bold text-green-400">${test.price}</p>
                <span className="text-xs bg-primary-600/30 text-primary-300 px-2 py-1 rounded">
                  {selectedTests.find((t) => t.id === test.id) ? 'Selected' : 'Click to select'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Test Schedule and Booking */}
      {selectedTests.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Test Summary</h3>

          <div className="space-y-3 mb-6">
            {selectedTests.map((test) => (
              <div key={test.id} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="font-semibold text-white">{test.name}</p>
                  <p className="text-sm text-gray-400">{test.turnaroundTime}</p>
                </div>
                <p className="text-lg font-bold text-green-400">${test.price}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/5 p-6 rounded-lg mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-300">Subtotal</span>
              <span className="text-white">${selectedTests.reduce((sum, t) => sum + t.price, 0).toFixed(2)}</span>
            </div>
            <div className="border-t border-white/10 pt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-white">Total</span>
              <span className="text-2xl font-bold text-green-400">
                ${selectedTests.reduce((sum, t) => sum + t.price, 0).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Save for Later
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-3 rounded-lg font-semibold hover:from-primary-700 hover:to-secondary-700 transition-all"
            >
              Book Tests
            </motion.button>
          </div>

          <p className="text-sm text-gray-400 text-center">
            Sample collection will be arranged at your preferred location. Results will be available within the estimated timeframe.
          </p>
        </motion.div>
      )}

      {/* AI Report Interpretation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass p-6 rounded-lg bg-gradient-to-r from-blue-600/20 to-purple-600/20"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="text-blue-400" />
          AI Report Interpretation
        </h3>
        <p className="text-gray-300 mb-4">
          Once you receive your test results, our AI will analyze them and provide:
        </p>
        <ul className="space-y-2 text-gray-300">
          <li>✓ Detailed interpretation of your results</li>
          <li>✓ Comparison with normal ranges</li>
          <li>✓ Health recommendations</li>
          <li>✓ Risk assessment</li>
          <li>✓ Doctor consultation suggestions</li>
        </ul>
      </motion.div>
    </motion.div>
  );
};

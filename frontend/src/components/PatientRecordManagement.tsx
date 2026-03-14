import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Upload, Download, Trash2, Eye } from 'react-icons/fa';

interface MedicalRecord {
  id: string;
  title: string;
  type: string;
  date: string;
  file: string;
  size: string;
}

const mockRecords: MedicalRecord[] = [
  {
    id: '1',
    title: 'Blood Test Report',
    type: 'Lab Report',
    date: '2024-03-10',
    file: 'blood-test-2024.pdf',
    size: '2.4 MB',
  },
  {
    id: '2',
    title: 'X-Ray Chest',
    type: 'Imaging',
    date: '2024-02-28',
    file: 'xray-chest-2024.pdf',
    size: '5.1 MB',
  },
  {
    id: '3',
    title: 'ECG Report',
    type: 'Cardiac',
    date: '2024-02-15',
    file: 'ecg-2024.pdf',
    size: '1.8 MB',
  },
  {
    id: '4',
    title: 'Diabetes Screening',
    type: 'Lab Report',
    date: '2024-01-20',
    file: 'diabetes-screening.pdf',
    size: '3.2 MB',
  },
];

export const PatientRecordManagement: React.FC = () => {
  const [records, setRecords] = useState(mockRecords);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  const recordVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1 },
    }),
    exit: { opacity: 0, x: 20 },
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter((r) => r.id !== id));
    setSelectedRecord(null);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Lab Report':
        return 'from-blue-400 to-blue-600';
      case 'Imaging':
        return 'from-purple-400 to-purple-600';
      case 'Cardiac':
        return 'from-red-400 to-red-600';
      default:
        return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 rounded-lg border-2 border-dashed border-primary-500/50 text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-4"
        >
          <Upload className="text-4xl text-primary-400 mx-auto" />
        </motion.div>
        <h3 className="text-xl font-bold text-white mb-2">Upload Medical Records</h3>
        <p className="text-gray-400 mb-4">
          Drag & drop or click to upload PDF, images, or medical documents
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
        >
          Browse Files
        </motion.button>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Records', value: records.length, icon: '📄' },
          { label: 'Storage Used', value: '12.5 GB', icon: '💾' },
          { label: 'Last Updated', value: '2 hours ago', icon: '⏰' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-4 rounded-lg text-center"
          >
            <p className="text-2xl mb-2">{stat.icon}</p>
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Records List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Records Column */}
        <div className="lg:col-span-2">
          <h3 className="text-xl font-bold text-white mb-4">Medical Records</h3>
          <div className="space-y-3">
            <AnimatePresence>
              {records.map((record, i) => (
                <motion.button
                  key={record.id}
                  custom={i}
                  variants={recordVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onClick={() => setSelectedRecord(record)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full glass p-4 rounded-lg text-left border-l-4 transition-all ${
                    selectedRecord?.id === record.id
                      ? `border-primary-500 bg-primary-600/20 ${getTypeColor(record.type)}`
                      : 'border-white/20 hover:border-primary-500'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <motion.div
                        animate={{ rotate: selectedRecord?.id === record.id ? 360 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`text-2xl bg-gradient-to-r ${getTypeColor(record.type)} bg-clip-text text-transparent`}
                      >
                        <FileText />
                      </motion.div>
                      <div>
                        <h4 className="font-semibold text-white">{record.title}</h4>
                        <p className="text-xs text-gray-400 mt-1">{record.type}</p>
                        <p className="text-xs text-gray-500 mt-1">{record.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">{record.size}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Preview Column */}
        <AnimatePresence>
          {selectedRecord && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-6 rounded-lg"
            >
              <h4 className="font-bold text-white mb-4">File Details</h4>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-gray-400 text-sm">File Name</p>
                  <p className="text-white font-semibold">{selectedRecord.file}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">File Type</p>
                  <p className="text-white font-semibold">{selectedRecord.type}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">File Size</p>
                  <p className="text-white font-semibold">{selectedRecord.size}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Uploaded Date</p>
                  <p className="text-white font-semibold">{selectedRecord.date}</p>
                </div>
              </div>

              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Eye size={16} />
                  View Document
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-secondary-600 hover:bg-secondary-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Download size={16} />
                  Download
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDeleteRecord(selectedRecord.id)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 size={16} />
                  Delete
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaHeartbeat, FaBrain, FaCalendar, FaVideo, FaExclamationTriangle, FaFileAlt, FaImage, FaCog, FaMoon, FaSun } from 'react-icons/fa';
import { AnimatedStarsBackground } from './components/AnimatedStarsBackground';
import { Navbar } from './components/Navbar';
import { HeaderAnimation } from './components/HeaderAnimation';
import { HealthDashboard } from './components/HealthDashboard';
import { AIMedicalAssistant } from './components/AIMedicalAssistant';
import { DiseasePredictor } from './components/DiseasePredictor';
import { AppointmentBooking } from './components/AppointmentBooking';
import { TelemedicineConsultation } from './components/TelemedicineConsultation';
import { EmergencyResponse } from './components/EmergencyResponse';
import { PatientRecordManagement } from './components/PatientRecordManagement';
import { MedicalImageAnalysis } from './components/MedicalImageAnalysis';
import './styles/globals.css';

type NavPage = 'dashboard' | 'assistant' | 'disease-predictor' | 'appointments' | 'telemedicine' | 'emergency' | 'records' | 'imaging';

interface HealthMetric {
  name: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  trend: number;
}

const mockHealthMetrics: HealthMetric[] = [
  { name: 'Heart Rate', value: 72, unit: 'bpm', status: 'normal', trend: -2 },
  { name: 'Blood Pressure', value: 120, unit: 'mmHg', status: 'normal', trend: 1 },
  { name: 'Blood Glucose', value: 95, unit: 'mg/dL', status: 'normal', trend: 3 },
  { name: 'Oxygen Level', value: 98, unit: '%', status: 'normal', trend: 0 },
];

function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('dashboard');
  const [darkMode, setDarkMode] = useState(true);

  const navLinks = [
    { label: 'Dashboard', href: 'dashboard', icon: <FaHome size={18} /> },
    { label: 'AI Assistant', href: 'assistant', icon: <FaBrain size={18} /> },
    { label: 'Disease Predict', href: 'disease-predictor', icon: <FaHeartbeat size={18} /> },
    { label: 'Appointments', href: 'appointments', icon: <FaCalendar size={18} /> },
    { label: 'Telemedicine', href: 'telemedicine', icon: <FaVideo size={18} /> },
    { label: 'Emergency SOS', href: 'emergency', icon: <FaExclamationTriangle size={18} /> },
    { label: 'My Records', href: 'records', icon: <FaFileAlt size={18} /> },
    { label: 'Image Analysis', href: 'imaging', icon: <FaImage size={18} /> },
  ];

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, type: 'spring' },
    },
    exit: { opacity: 0, y: -20 },
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <HealthDashboard metrics={mockHealthMetrics} />;
      case 'assistant':
        return <AIMedicalAssistant />;
      case 'disease-predictor':
        return <DiseasePredictor />;
      case 'appointments':
        return <AppointmentBooking />;
      case 'telemedicine':
        return <TelemedicineConsultation />;
      case 'emergency':
        return <EmergencyResponse />;
      case 'records':
        return <PatientRecordManagement />;
      case 'imaging':
        return <MedicalImageAnalysis />;
      default:
        return <HealthDashboard metrics={mockHealthMetrics} />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <AnimatedStarsBackground />

      {/* Navbar */}
      <Navbar links={navLinks} onLinkClick={(href) => setCurrentPage(href as NavPage)} />

      {/* Main Content */}
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 bg-clip-text text-transparent mb-2">
                  MediCare AI
                </h1>
                <p className="text-gray-400">Your Intelligent Healthcare Companion</p>
              </div>

              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className="p-3 rounded-full bg-primary-600/20 hover:bg-primary-600/40 transition-colors"
              >
                {darkMode ? <FaSun className="text-yellow-400 text-2xl" /> : <FaMoon className="text-blue-400 text-2xl" />}
              </motion.button>
            </div>

            <HeaderAnimation />
          </motion.div>

          {/* Page Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              variants={pageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-black/40 border-t border-white/10 mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {[
              {
                title: 'Healthcare',
                items: ['Appointments', 'Telemedicine', 'Records', 'Prescriptions'],
              },
              {
                title: 'AI Features',
                items: ['Symptom Analysis', 'Disease Prediction', 'Health Insights', 'Image Analysis'],
              },
              {
                title: 'Support',
                items: ['Help Center', 'Contact Us', 'FAQ', 'Community'],
              },
              {
                title: 'Legal',
                items: ['Privacy Policy', 'Terms of Service', 'Security', 'Compliance'],
              },
            ].map((column, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <h4 className="font-bold text-white mb-4">{column.title}</h4>
                <ul className="space-y-2">
                  {column.items.map((item, j) => (
                    <li key={j}>
                      <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1 }}
            className="h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent mb-8"
          />

          <div className="flex justify-between items-center">
            <p className="text-gray-400">© 2024 MediCare AI. All rights reserved.</p>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="text-2xl"
            >
              🏥
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;

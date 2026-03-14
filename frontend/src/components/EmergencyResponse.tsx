import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, MapPin, Phone, Clock } from 'react-icons/fa';

const mockNearbyHospitals = [
  {
    id: 1,
    name: 'Central Medical Hospital',
    distance: 0.5,
    beds: 45,
    emergencyRating: 4.9,
    phone: '+1-555-0101',
    address: '123 Medical St, City, State',
  },
  {
    id: 2,
    name: 'St. Grace Hospital',
    distance: 1.2,
    beds: 23,
    emergencyRating: 4.7,
    phone: '+1-555-0102',
    address: '456 Health Ave, City, State',
  },
  {
    id: 3,
    name: 'City Care Medical Center',
    distance: 2.1,
    beds: 12,
    emergencyRating: 4.6,
    phone: '+1-555-0103',
    address: '789 Care Blvd, City, State',
  },
];

export const EmergencyResponse: React.FC = () => {
  const handleSOS = () => {
    alert('🚨 Emergency SOS Activated! Your location and medical data are being shared with nearby hospitals.');
  };

  const hospitalCardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.15 },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* SOS Button */}
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="relative"
      >
        <motion.button
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              '0 0 0 0 rgba(239, 68, 68, 0.7)',
              '0 0 0 20px rgba(239, 68, 68, 0)',
              '0 0 0 0 rgba(239, 68, 68, 0)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={handleSOS}
          className="w-full py-6 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-bold text-xl hover:from-red-700 hover:to-red-800 transition-all shadow-lg"
        >
          🚨 EMERGENCY SOS
        </motion.button>
      </motion.div>

      {/* Warning Alert */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass bg-red-600/20 border-l-4 border-red-500 p-4 rounded-lg"
      >
        <div className="flex gap-3">
          <AlertTriangle className="text-red-400 text-2xl flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-red-300 mb-1">Emergency Mode Active</h4>
            <p className="text-gray-300 text-sm">
              Your location, medical history, and emergency contacts will be shared immediately
              with nearby hospitals and emergency services.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Nearby Hospitals */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Nearby Hospitals</h3>
        <div className="space-y-4">
          {mockNearbyHospitals.map((hospital, i) => (
            <motion.div
              key={hospital.id}
              custom={i}
              variants={hospitalCardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.02 }}
              className="glass p-5 rounded-lg border-l-4 border-primary-500"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-white text-lg">{hospital.name}</h4>
                  <p className="text-primary-400 text-sm flex items-center gap-2 mt-1">
                    <MapPin size={16} />
                    {hospital.distance} km away
                  </p>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-right"
                >
                  <p className="text-green-400 font-bold">{hospital.emergencyRating}⭐</p>
                  <p className="text-xs text-gray-400">Emergency Rating</p>
                </motion.div>
              </div>

              <p className="text-gray-300 text-sm mb-3">{hospital.address}</p>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white/5 p-2 rounded text-center">
                  <p className="text-2xl font-bold text-primary-400">{hospital.beds}</p>
                  <p className="text-xs text-gray-400">Available Beds</p>
                </div>
                <div className="bg-white/5 p-2 rounded text-center">
                  <p className="text-lg">🏥</p>
                  <p className="text-xs text-gray-400">24/7 Available</p>
                </div>
                <div className="bg-white/5 p-2 rounded text-center">
                  <p className="text-lg">🚑</p>
                  <p className="text-xs text-gray-400">Ambulance Ready</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone size={16} />
                Call Now: {hospital.phone}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Emergency Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass p-6 rounded-lg"
      >
        <h3 className="text-xl font-bold text-white mb-4">Emergency Contacts</h3>
        <div className="space-y-3">
          {[
            { label: 'Police', number: '+1-555-0100', icon: '🚔' },
            { label: 'Ambulance', number: '+1-555-0101', icon: '🚑' },
            { label: 'Fire Department', number: '+1-555-0102', icon: '🚒' },
          ].map((contact, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02 }}
              className="w-full flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
            >
              <span className="text-xl">{contact.icon}</span>
              <div className="flex-1 text-left ml-3">
                <p className="font-semibold text-white">{contact.label}</p>
              </div>
              <span className="text-primary-400 font-bold">{contact.number}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

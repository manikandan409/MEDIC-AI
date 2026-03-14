import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Star, Video, MessageSquare } from 'react-icons/fa';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  experience: number;
  rating: number;
  reviews: number;
  fee: number;
  available: boolean;
  nextSlot: string;
  image: string;
}

const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    qualification: 'MD, Board Certified',
    experience: 12,
    rating: 4.8,
    reviews: 245,
    fee: 150,
    available: true,
    nextSlot: 'Today at 3:00 PM',
    image: '👩‍⚕️',
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Endocrinologist',
    qualification: 'MBBS, MD',
    experience: 15,
    rating: 4.9,
    reviews: 312,
    fee: 180,
    available: true,
    nextSlot: 'Tomorrow at 10:00 AM',
    image: '👨‍⚕️',
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Neurologist',
    qualification: 'MD, Neurologist',
    experience: 8,
    rating: 4.7,
    reviews: 156,
    fee: 140,
    available: false,
    nextSlot: 'Next week',
    image: '👩‍⚕️',
  },
];

export const AppointmentBooking: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [consultationType, setConsultationType] = useState<'video' | 'chat'>('video');

  const doctorCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  const handleBookAppointment = () => {
    if (selectedDoctor) {
      alert(
        `Appointment booked with ${selectedDoctor.name} via ${consultationType} consultation for ${selectedDoctor.nextSlot}`
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Consultation Type Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-6 rounded-lg"
      >
        <h3 className="text-lg font-bold text-white mb-4">Consultation Type</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { type: 'video' as const, icon: Video, label: 'Video Call' },
            { type: 'chat' as const, icon: MessageSquare, label: 'Chat Support' },
          ].map(({ type, icon: Icon, label }) => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setConsultationType(type)}
              className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-3 ${
                consultationType === type
                  ? 'border-primary-500 bg-primary-600/20'
                  : 'border-white/20 bg-white/5 hover:border-white/40'
              }`}
            >
              <Icon className="text-xl" />
              <span className="font-semibold">{label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Doctors List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockDoctors.map((doctor, i) => (
          <motion.div
            key={doctor.id}
            custom={i}
            variants={doctorCardVariants}
            initial="hidden"
            animate="visible"
            onClick={() => setSelectedDoctor(doctor)}
            whileHover={{ scale: 1.03, y: -5 }}
            className={`glass p-6 rounded-lg cursor-pointer transition-all border-2 ${
              selectedDoctor?.id === doctor.id
                ? 'border-primary-500 bg-primary-600/20'
                : 'border-white/10'
            }`}
          >
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">{doctor.image}</div>
              <h3 className="text-lg font-bold text-white">{doctor.name}</h3>
              <p className="text-primary-400 text-sm font-semibold">{doctor.specialization}</p>
            </div>

            <div className="space-y-2 text-sm text-gray-300 mb-4">
              <p className="flex items-center gap-2">
                <span>📚</span>
                {doctor.qualification}
              </p>
              <p className="flex items-center gap-2">
                <span>⏱️</span>
                {doctor.experience} years experience
              </p>
              <p className="flex items-center gap-2">
                <Star className="text-yellow-400" size={16} />
                {doctor.rating} ({doctor.reviews} reviews)
              </p>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Consultation Fee</span>
                <span className="font-bold text-primary-400">${doctor.fee}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={16} className="text-gray-400" />
                <span className={doctor.available ? 'text-green-400' : 'text-gray-400'}>
                  {doctor.nextSlot}
                </span>
              </div>
            </div>

            {doctor.available && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="h-1 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full mt-4"
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Booking Details */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass p-8 rounded-lg"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Confirm Your Appointment</h3>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Doctor</p>
                <p className="text-lg font-bold text-white">{selectedDoctor.name}</p>
                <p className="text-primary-400">{selectedDoctor.specialization}</p>
              </div>

              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Consultation Type</p>
                <p className="text-lg font-bold text-white capitalize">{consultationType}</p>
                <p className="text-gray-400">${selectedDoctor.fee}</p>
              </div>

              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Available Slot</p>
                <p className="text-lg font-bold text-white">{selectedDoctor.nextSlot}</p>
              </div>

              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Total Cost</p>
                <p className="text-2xl font-bold text-green-400">${selectedDoctor.fee}</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBookAppointment}
              className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold py-3 rounded-lg hover:from-primary-700 hover:to-secondary-700 transition-all"
            >
              Confirm Appointment
            </motion.button>

            <p className="text-center text-gray-400 text-sm mt-4">
              You'll receive a confirmation email and appointment link
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

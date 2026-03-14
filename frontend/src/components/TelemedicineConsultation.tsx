import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Mic, MicOff, VideoOff, Phone, Share2, Download } from 'react-icons/fa';

export const TelemedicineConsultation: React.FC = () => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [callDuration, setCallDuration] = useState('12:34');

  const controlButtonVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-lg overflow-hidden"
    >
      <div className="bg-gradient-to-r from-primary-600/30 to-secondary-600/30 border-b border-white/10 p-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-white text-lg">Dr. Sarah Johnson</h3>
            <p className="text-gray-400 text-sm">Live Consultation</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary-400">{callDuration}</p>
            <p className="text-xs text-gray-400">Call Duration</p>
          </div>
        </div>
      </div>

      {/* Video Area */}
      <div className="relative aspect-video bg-black/50 flex items-center justify-center overflow-hidden mb-4">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-secondary-600/20"
        />

        {isVideoOn ? (
          <div className="text-center z-10">
            <div className="text-7xl mb-4">👨‍⚕️</div>
            <p className="text-white font-semibold">Dr. Sarah Johnson</p>
            <p className="text-gray-400 text-sm">Connected</p>
          </div>
        ) : (
          <div className="text-center z-10">
            <VideoOff className="text-6xl text-gray-500 mx-auto mb-4" />
            <p className="text-white font-semibold">Video Off</p>
          </div>
        )}

        {/* Local Video Preview */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute bottom-4 right-4 w-32 h-32 bg-white/10 border-2 border-white/20 rounded-lg overflow-hidden"
        >
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl">👤</span>
          </div>
        </motion.div>
      </div>

      {/* Chat and Documents */}
      <div className="grid grid-cols-3 gap-4 p-4 bg-white/5 mb-4">
        <div className="bg-white/5 p-3 rounded-lg text-center">
          <MessageSquare className="text-primary-400 mx-auto mb-2" size={20} />
          <p className="text-xs text-gray-300">Chat History</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg text-center">
          <Share2 className="text-secondary-400 mx-auto mb-2" size={20} />
          <p className="text-xs text-gray-300">Share Reports</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg text-center">
          <Download className="text-green-400 mx-auto mb-2" size={20} />
          <p className="text-xs text-gray-300">Prescription</p>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="p-6 flex justify-center gap-4">
        <motion.button
          custom={0}
          variants={controlButtonVariants}
          initial="hidden"
          animate="visible"
          onClick={() => setIsMicOn(!isMicOn)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`p-4 rounded-full transition-all ${
            isMicOn
              ? 'bg-gradient-to-r from-primary-600 to-secondary-600'
              : 'bg-red-600 hover:bg-red-700'
          }`}
        >
          {isMicOn ? <Mic className="text-white text-xl" /> : <MicOff className="text-white text-xl" />}
        </motion.button>

        <motion.button
          custom={1}
          variants={controlButtonVariants}
          initial="hidden"
          animate="visible"
          onClick={() => setIsVideoOn(!isVideoOn)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`p-4 rounded-full transition-all ${
            isVideoOn
              ? 'bg-gradient-to-r from-primary-600 to-secondary-600'
              : 'bg-red-600 hover:bg-red-700'
          }`}
        >
          {isVideoOn ? <Video className="text-white text-xl" /> : <VideoOff className="text-white text-xl" />}
        </motion.button>

        <motion.button
          custom={2}
          variants={controlButtonVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-4 rounded-full bg-red-600 hover:bg-red-700 transition-all"
        >
          <Phone className="text-white text-xl" />
        </motion.button>
      </div>
    </motion.div>
  );
};

import { MessageSquare } from 'react-icons/fa';

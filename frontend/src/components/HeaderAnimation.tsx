import React from 'react';
import { motion } from 'framer-motion';
import { FaHeartbeat, FaStethoscope, FaDna, FaPlus } from 'react-icons/fa';

export const HeaderAnimation: React.FC = () => {
  const iconVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        type: 'spring',
        stiffness: 100,
      },
    }),
  };

  return (
    <div className="relative h-32 flex items-center justify-center overflow-hidden bg-gradient-to-r from-primary-600/20 to-secondary-600/20 rounded-lg mb-8">
      <motion.div className="flex gap-8 items-center justify-center">
        <motion.div
          custom={0}
          variants={iconVariants}
          initial="hidden"
          animate="visible"
          className="animate-pulse-heart"
        >
          <FaHeartbeat className="text-red-400 text-4xl" />
        </motion.div>
        <motion.div
          custom={1}
          variants={iconVariants}
          initial="hidden"
          animate="visible"
        >
          <FaStethoscope className="text-primary-400 text-4xl animate-float" />
        </motion.div>
        <motion.div
          custom={2}
          variants={iconVariants}
          initial="hidden"
          animate="visible"
          className="animate-float"
          style={{ animationDelay: '0.3s' }}
        >
          <FaDna className="text-secondary-400 text-4xl" />
        </motion.div>
        <motion.div
          custom={3}
          variants={iconVariants}
          initial="hidden"
          animate="visible"
        >
          <FaPlus className="text-green-400 text-4xl animate-float" style={{ animationDelay: '0.6s' }} />
        </motion.div>
      </motion.div>

      {/* Animated health wave */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
};

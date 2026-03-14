import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

interface NavLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface NavbarProps {
  links: NavLink[];
  onLinkClick?: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ links, onLinkClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuVariants = {
    hidden: { opacity: 0, x: -300 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 },
    },
    exit: { opacity: 0, x: -300, transition: { duration: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent"
          >
            🏥 MediCare AI
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {links.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onLinkClick?.(link.href);
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  color: '#22c55e',
                }}
                className="flex items-center gap-2 text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
              >
                {link.icon}
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden pb-4 border-t border-white/10"
            >
              {links.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onLinkClick?.(link.href);
                    setIsOpen(false);
                  }}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-primary-600/20 rounded-lg transition-colors"
                >
                  {link.icon}
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

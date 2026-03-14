import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Package, AlertTriangle, Clock } from 'react-icons/fa';

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  quantity: number;
  price: number;
  sideEffects: string[];
  interactions: string[];
  inStock: boolean;
}

const mockMedicines: Medicine[] = [
  {
    id: '1',
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    quantity: 30,
    price: 15.99,
    sideEffects: ['Nausea', 'Headache'],
    interactions: ['Alcohol', 'Contrast dye'],
    inStock: true,
  },
  {
    id: '2',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    quantity: 20,
    price: 12.99,
    sideEffects: ['Dry cough', 'Dizziness'],
    interactions: ['NSAIDs', 'Potassium supplements'],
    inStock: true,
  },
];

export const PharmacyManagement: React.FC = () => {
  const [medicines, setMedicines] = useState(mockMedicines);
  const [cart, setCart] = useState<Medicine[]>([]);

  const handleAddToCart = (medicine: Medicine) => {
    setCart([...cart, medicine]);
  };

  const medicineCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Medicines Available', value: medicines.length, icon: '💊' },
          { label: 'Items in Cart', value: cart.length, icon: '🛒' },
          { label: 'Total Cost', value: `$${cart.reduce((sum, m) => sum + m.price, 0).toFixed(2)}`, icon: '💰' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-4 rounded-lg text-center"
          >
            <p className="text-3xl mb-2">{stat.icon}</p>
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Drug Interaction Checker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass p-6 rounded-lg bg-yellow-600/20 border-l-4 border-yellow-500"
      >
        <div className="flex gap-3">
          <AlertTriangle className="text-yellow-400 text-2xl flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-yellow-300 mb-2">Drug Interaction Checker</h3>
            <p className="text-gray-300 text-sm">
              Always check for interactions when taking multiple medicines. Our AI analyzes potential drug interactions.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Medicines Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Available Medicines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {medicines.map((medicine, i) => (
            <motion.div
              key={medicine.id}
              custom={i}
              variants={medicineCardVariants}
              initial="hidden"
              animate="visible"
              className="glass p-6 rounded-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">{medicine.name}</h4>
                  <p className="text-primary-400 text-sm">{medicine.dosage}</p>
                </div>
                <p className="text-2xl font-bold text-green-400">${medicine.price}</p>
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-300">
                <p className="flex items-center gap-2">
                  <Clock size={14} />
                  {medicine.frequency}
                </p>
                <p className="flex items-center gap-2">
                  <Package size={14} />
                  {medicine.quantity} tablets available
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAddToCart(medicine)}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-6 rounded-lg"
        >
          <h3 className="text-xl font-bold text-white mb-4">Order Summary</h3>
          <div className="space-y-3 mb-6">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-300">
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 mb-6">
            <div className="flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>${cart.reduce((sum, m) => sum + m.price, 0).toFixed(2)}</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold py-3 rounded-lg hover:from-primary-700 hover:to-secondary-700 transition-all"
          >
            Proceed to Checkout
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};

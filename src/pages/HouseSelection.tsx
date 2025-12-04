/**
 * House Selection Page
 * Ana hanedan seçim ekranı - 4 hanedan kartı gösterir
 */

import React from 'react';
import { motion } from 'framer-motion';
import HouseCard from '../components/HouseCard';
import { houses } from '../data/houses';
import { useHouse } from '../context/HouseContext';
import type { HouseName } from '../data/houses';

const HouseSelection: React.FC = () => {
  const { selectHouse, setCurrentPage } = useHouse();

  // Hanedan seçildiğinde
  const handleSelectHouse = (houseName: HouseName) => {
    selectHouse(houseName);
    // 1 saniyelik geçiş animasyonu sonrası login ekranına geç
    setTimeout(() => {
      setCurrentPage('login');
    }, 1000);
  };

  // Container animasyon varyantları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.5 },
    },
  };

  // Kart animasyon varyantları
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-12"
      style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)',
      }}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
    >
      {/* Arka plan efekti */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(100, 100, 100, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(100, 100, 100, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Başlık */}
      <motion.div
        className="text-center mb-16 z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wider">
          Choose Your House
        </h1>
        <p className="text-xl text-gray-400 italic">
          Choose your allegiance wisely, for the realm remembers...
        </p>
      </motion.div>

      {/* Hanedan kartları grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl z-10"
        variants={containerVariants}
      >
        {houses.map((house) => (
          <motion.div key={house.id} variants={cardVariants}>
            <HouseCard
              house={house}
              onSelect={() => handleSelectHouse(house.id)}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Alt dekorasyon çizgisi */}
      <motion.div
        className="mt-16 h-px w-64 bg-gradient-to-r from-transparent via-gray-600 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1 }}
      />
    </motion.div>
  );
};

export default HouseSelection;

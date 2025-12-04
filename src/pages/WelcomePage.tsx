/**
 * Welcome Page
 * Başarılı giriş sonrası hoşgeldin sayfası
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useHouse } from '../context/HouseContext';
import { getHouseLogo } from '../components/HouseLogos';

// Arka plan bileşenleri
import SnowBackground from '../components/backgrounds/SnowBackground';
import FireBackground from '../components/backgrounds/FireBackground';
import GoldBackground from '../components/backgrounds/GoldBackground';
import StormBackground from '../components/backgrounds/StormBackground';

const WelcomePage: React.FC = () => {
  const { selectedHouse, clearHouse } = useHouse();

  // Eğer hanedan seçilmemişse null döndür
  if (!selectedHouse) return null;

  // Hanedana göre arka plan bileşeni
  const getBackground = () => {
    switch (selectedHouse.id) {
      case 'stark':
        return <SnowBackground />;
      case 'targaryen':
        return <FireBackground />;
      case 'lannister':
        return <GoldBackground />;
      case 'baratheon':
        return <StormBackground />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: selectedHouse.theme.background }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Dinamik arka plan */}
      {getBackground()}

      {/* İçerik */}
      <motion.div
        className="relative z-10 text-center max-w-2xl"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.8, 
          type: 'spring',
          stiffness: 100,
        }}
      >
        {/* Hanedan logosu - Orijinal PNG */}
        <motion.div
          className="mb-8 flex justify-center"
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            filter: `drop-shadow(0 0 30px ${selectedHouse.colors.glow})`,
          }}
        >
          {getHouseLogo(selectedHouse.id, "w-40 h-40")}
        </motion.div>

        {/* Başarı rozeti */}
        <motion.div
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div 
            className="inline-block px-6 py-2 rounded-full border-2"
            style={{
              borderColor: selectedHouse.colors.primary,
              backgroundColor: `${selectedHouse.colors.primary}22`,
            }}
          >
            <span 
              className="text-sm tracking-widest uppercase"
              style={{ color: selectedHouse.colors.primary }}
            >
              ✓ Oath Sworn
            </span>
          </div>
        </motion.div>

        {/* Hoşgeldin mesajı */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-6"
          style={{ color: selectedHouse.colors.primary }}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          House {selectedHouse.name}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl italic mb-12"
          style={{ color: selectedHouse.theme.text }}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {selectedHouse.theme.welcomeMessage}
        </motion.p>

        {/* Dekoratif çizgi */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-12"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div 
            className="h-px w-24"
            style={{ backgroundColor: selectedHouse.colors.primary }}
          />
          <span 
            className="text-2xl"
            style={{ color: selectedHouse.colors.primary }}
          >
            ⚔
          </span>
          <div 
            className="h-px w-24"
            style={{ backgroundColor: selectedHouse.colors.primary }}
          />
        </motion.div>

        {/* Hanedan sloganı */}
        <motion.p
          className="text-lg tracking-widest uppercase mb-12"
          style={{ color: selectedHouse.colors.accent }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.2 }}
        >
          "{selectedHouse.motto}"
        </motion.p>

        {/* Yeni seçim butonu */}
        <motion.button
          onClick={clearHouse}
          className="px-8 py-3 rounded-lg border-2 font-medium tracking-wide transition-all duration-300"
          style={{
            borderColor: selectedHouse.colors.primary,
            color: selectedHouse.colors.primary,
            backgroundColor: 'transparent',
          }}
          whileHover={{ 
            scale: 1.05,
            backgroundColor: `${selectedHouse.colors.primary}22`,
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          Choose Another House
        </motion.button>
      </motion.div>

      {/* Alt köşe dekorasyonu */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2 }}
      >
        <p 
          className="text-sm tracking-wider"
          style={{ color: selectedHouse.theme.text }}
        >
          The realm awaits your command
        </p>
      </motion.div>
    </motion.div>
  );
};

export default WelcomePage;

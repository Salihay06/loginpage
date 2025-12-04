/**
 * HouseCard Component
 * Hanedan seçim kartı - hover efektleri ve animasyonlar içerir
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { House } from '../data/houses';
import { getHouseLogo } from './HouseLogos';

interface HouseCardProps {
  house: House;
  onSelect: () => void;
}

const HouseCard: React.FC<HouseCardProps> = ({ house, onSelect }) => {
  return (
    <motion.div
      // Giriş animasyonu
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      // Hover animasyonu
      whileHover={{ 
        scale: 1.05,
        boxShadow: `0 0 40px ${house.colors.glow}`,
      }}
      // Tıklama animasyonu
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className="relative cursor-pointer rounded-2xl p-8 backdrop-blur-sm border-2 transition-all duration-300"
      style={{
        background: `linear-gradient(145deg, ${house.colors.secondary}22, ${house.colors.primary}11)`,
        borderColor: `${house.colors.primary}44`,
      }}
    >
      {/* Glow efekti arka planı */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0"
        whileHover={{ opacity: 1 }}
        style={{
          background: `radial-gradient(circle at center, ${house.colors.glow}, transparent 70%)`,
        }}
      />

      {/* İçerik container */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        {/* Hanedan logosu - Orijinal PNG */}
        <motion.div
          className={`${house.id === 'stark' ? 'w-36 h-36' : 'w-28 h-28'} flex items-center justify-center`}
          whileHover={{ 
            rotate: [0, -5, 5, -5, 0],
            scale: 1.1,
            transition: { duration: 0.5 }
          }}
          style={{
            filter: `drop-shadow(0 0 10px ${house.colors.glow})`,
          }}
        >
          {getHouseLogo(house.id, "w-full h-full")}
        </motion.div>

        {/* Hanedan adı */}
        <h2 
          className="text-2xl font-bold tracking-wider"
          style={{ color: house.colors.primary }}
        >
          House {house.name}
        </h2>

        {/* Hayvan adı */}
        <p 
          className="text-sm uppercase tracking-widest opacity-70"
          style={{ color: house.colors.accent }}
        >
          {house.animal}
        </p>

        {/* Motto */}
        <p 
          className="text-sm italic text-center mt-2 opacity-80"
          style={{ color: house.colors.primary }}
        >
          "{house.motto}"
        </p>
      </div>

      {/* Alt çizgi efekti */}
      <motion.div
        className="absolute bottom-0 left-1/2 h-1 rounded-full"
        initial={{ width: 0, x: '-50%' }}
        whileHover={{ width: '80%' }}
        transition={{ duration: 0.3 }}
        style={{ backgroundColor: house.colors.primary }}
      />
    </motion.div>
  );
};

export default HouseCard;

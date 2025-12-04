/**
 * Storm Background Animation
 * Baratheon hanedanı için fırtına ve şimşek animasyonu
 */

import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StormBackground: React.FC = () => {
  // Şimşek durumu
  const [lightning, setLightning] = useState(false);

  // Yağmur damlaları
  const raindrops = useMemo(() => {
    return Array.from({ length: 150 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 0.5 + Math.random() * 0.5,
      height: 10 + Math.random() * 20,
    }));
  }, []);

  // Bulut parçaları
  const clouds = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: i * 15,
      y: Math.random() * 20,
      size: 150 + Math.random() * 200,
      duration: 20 + Math.random() * 20,
    }));
  }, []);

  // Rastgele şimşek efekti
  useEffect(() => {
    const triggerLightning = () => {
      setLightning(true);
      setTimeout(() => setLightning(false), 200);
      
      // Bir sonraki şimşek için rastgele zamanlama
      const nextLightning = 3000 + Math.random() * 7000;
      setTimeout(triggerLightning, nextLightning);
    };

    const timeout = setTimeout(triggerLightning, 2000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Karanlık fırtına arka planı */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, #0a0a0a 0%, #1a1a2e 100%)',
        }}
      />

      {/* Hareketli bulutlar */}
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute rounded-full opacity-30"
          style={{
            top: `${cloud.y}%`,
            width: cloud.size,
            height: cloud.size * 0.4,
            background: 'radial-gradient(ellipse, rgba(100, 100, 120, 0.6) 0%, transparent 70%)',
          }}
          initial={{ left: `-${cloud.size}px` }}
          animate={{ left: '120%' }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Şimşek efekti */}
      <AnimatePresence>
        {lightning && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.5, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              background: 'linear-gradient(to bottom, rgba(234, 179, 8, 0.3) 0%, transparent 50%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Şimşek çizgisi */}
      <AnimatePresence>
        {lightning && (
          <motion.svg
            className="absolute w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <path
              d="M400,0 L380,150 L420,160 L350,350 L400,360 L300,500"
              stroke="rgba(250, 204, 21, 0.9)"
              strokeWidth="3"
              fill="none"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(250, 204, 21, 0.8))',
              }}
            />
          </motion.svg>
        )}
      </AnimatePresence>

      {/* Yağmur damlaları */}
      {raindrops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute w-0.5 bg-gradient-to-b from-transparent to-gray-400 opacity-30"
          style={{
            left: `${drop.x}%`,
            height: drop.height,
          }}
          initial={{ y: '-20px' }}
          animate={{ y: '110vh' }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Alt sis efekti */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: 'linear-gradient(to top, rgba(20, 20, 30, 0.8) 0%, transparent 100%)',
        }}
      />
    </div>
  );
};

export default StormBackground;

/**
 * Snow Background Animation
 * Stark hanedanı için kar yağışı animasyonu
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const SnowBackground: React.FC = () => {
  // Kar tanelerini oluştur
  const snowflakes = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // % pozisyon
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 10,
      size: 2 + Math.random() * 6,
      opacity: 0.3 + Math.random() * 0.7,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Sis efekti */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(15, 23, 42, 0.5) 100%)',
        }}
      />
      
      {/* Kar taneleri */}
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${flake.x}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
          initial={{ y: -20 }}
          animate={{
            y: '110vh',
            x: [0, 20, -20, 10, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Buz kristalleri efekti */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(147, 197, 253, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(147, 197, 253, 0.2) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  );
};

export default SnowBackground;

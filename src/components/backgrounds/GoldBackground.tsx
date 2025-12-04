/**
 * Gold Background Animation
 * Lannister hanedanı için altın parıltı animasyonu
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const GoldBackground: React.FC = () => {
  // Altın parçacıkları
  const goldParticles = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 2 + Math.random() * 3,
      size: 3 + Math.random() * 6,
    }));
  }, []);

  // Işık huzmeleri
  const lightBeams = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: 20 + (i * 15),
      delay: i * 0.5,
      width: 2 + Math.random() * 3,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Altın gradient arka plan */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(251, 191, 36, 0.1) 0%, transparent 70%)',
        }}
      />

      {/* Işık huzmeleri */}
      {lightBeams.map((beam) => (
        <motion.div
          key={beam.id}
          className="absolute top-0 h-full"
          style={{
            left: `${beam.x}%`,
            width: beam.width,
            background: 'linear-gradient(to bottom, rgba(251, 191, 36, 0.3) 0%, transparent 100%)',
            transform: 'rotate(15deg)',
            transformOrigin: 'top center',
          }}
          animate={{
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: 4,
            delay: beam.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Altın parçacıkları (sparkle efekti) */}
      {goldParticles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 180],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Yıldız şekli */}
          <svg viewBox="0 0 24 24" fill="rgba(251, 191, 36, 0.8)">
            <path d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z" />
          </svg>
        </motion.div>
      ))}

      {/* Altın ışık dalgası */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 30% 50%, rgba(251, 191, 36, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 70% 50%, rgba(251, 191, 36, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 30% 50%, rgba(251, 191, 36, 0.15) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Köşe parıltıları */}
      <div 
        className="absolute top-0 left-0 w-96 h-96"
        style={{
          background: 'radial-gradient(circle at top left, rgba(251, 191, 36, 0.2) 0%, transparent 50%)',
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-96 h-96"
        style={{
          background: 'radial-gradient(circle at bottom right, rgba(251, 191, 36, 0.2) 0%, transparent 50%)',
        }}
      />
    </div>
  );
};

export default GoldBackground;

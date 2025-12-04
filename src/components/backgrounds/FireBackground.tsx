/**
 * Fire Background Animation
 * Targaryen hanedanı için alev ve duman animasyonu
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const FireBackground: React.FC = () => {
  // Kıvılcımları oluştur
  const sparks = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 3,
      size: 2 + Math.random() * 4,
    }));
  }, []);

  // Duman parçacıkları
  const smokeParticles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 7,
      size: 100 + Math.random() * 200,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Karanlık arka plan overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(69, 10, 10, 0.8) 0%, transparent 50%)',
        }}
      />

      {/* Alev efekti - alt kısım */}
      <div className="absolute bottom-0 left-0 right-0 h-48">
        <motion.div
          className="absolute inset-0"
          animate={{
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background: 'linear-gradient(to top, rgba(220, 38, 38, 0.6) 0%, rgba(249, 115, 22, 0.3) 50%, transparent 100%)',
          }}
        />
      </div>

      {/* Duman parçacıkları */}
      {smokeParticles.map((smoke) => (
        <motion.div
          key={smoke.id}
          className="absolute rounded-full"
          style={{
            left: `${smoke.x}%`,
            bottom: 0,
            width: smoke.size,
            height: smoke.size,
            background: 'radial-gradient(circle, rgba(100, 100, 100, 0.3) 0%, transparent 70%)',
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: '-100vh',
            opacity: [0, 0.5, 0],
            scale: [1, 2, 3],
          }}
          transition={{
            duration: smoke.duration,
            delay: smoke.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Kıvılcımlar */}
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute rounded-full"
          style={{
            left: `${spark.x}%`,
            bottom: 0,
            width: spark.size,
            height: spark.size,
            background: '#f97316',
            boxShadow: '0 0 10px #f97316, 0 0 20px #dc2626',
          }}
          initial={{ y: 0, opacity: 1 }}
          animate={{
            y: '-60vh',
            x: [0, 30, -30, 20, 0],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Kırmızı parıltı */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: 'radial-gradient(circle at 50% 100%, rgba(220, 38, 38, 0.4) 0%, transparent 50%)',
        }}
      />
    </div>
  );
};

export default FireBackground;

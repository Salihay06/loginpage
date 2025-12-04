/**
 * Login Page
 * Hanedana özgü temalı giriş ekranı
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHouse } from '../context/HouseContext';
import { getHouseLogo } from '../components/HouseLogos';

// Arka plan bileşenleri
import SnowBackground from '../components/backgrounds/SnowBackground';
import FireBackground from '../components/backgrounds/FireBackground';
import GoldBackground from '../components/backgrounds/GoldBackground';
import StormBackground from '../components/backgrounds/StormBackground';

const LoginPage: React.FC = () => {
  const { selectedHouse, setCurrentPage } = useHouse();
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showEffect, setShowEffect] = useState(false);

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

  // Form gönderme
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowEffect(true);

    // 2 saniye sonra welcome sayfasına geç
    setTimeout(() => {
      setCurrentPage('welcome');
    }, 2000);
  };

  // Buton efekt stili
  const getButtonEffectStyle = () => {
    switch (selectedHouse.id) {
      case 'stark':
        return 'from-blue-200/50 via-white/80 to-blue-200/50';
      case 'targaryen':
        return 'from-red-600/50 via-orange-500/80 to-red-600/50';
      case 'lannister':
        return 'from-yellow-400/50 via-yellow-200/80 to-yellow-400/50';
      case 'baratheon':
        return 'from-yellow-400/50 via-white/80 to-yellow-400/50';
      default:
        return '';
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

      {/* Buton tıklama efekti */}
      <AnimatePresence>
        {showEffect && (
          <motion.div
            className={`fixed inset-0 bg-gradient-radial ${getButtonEffectStyle()} z-40`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0, 3, 3] }}
            transition={{ duration: 1.5 }}
            style={{
              background: `radial-gradient(circle at center, ${selectedHouse.colors.primary}88, transparent 70%)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* İçerik container */}
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Hanedan logosu - Orijinal PNG */}
        <motion.div
          className="flex justify-center mb-8"
          animate={{ 
            scale: [1, 1.05, 1],
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            filter: `drop-shadow(0 0 20px ${selectedHouse.colors.glow})`,
          }}
        >
          {getHouseLogo(selectedHouse.id, "w-32 h-32")}
        </motion.div>

        {/* Hanedan başlığı */}
        <motion.h1
          className="text-3xl md:text-4xl font-bold text-center mb-4 tracking-widest"
          style={{ color: selectedHouse.colors.primary }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {selectedHouse.theme.title}
        </motion.h1>

        {/* Motto */}
        <motion.p
          className="text-center mb-12 italic text-lg"
          style={{ color: selectedHouse.colors.accent }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.7 }}
        >
          "{selectedHouse.motto}"
        </motion.p>

        {/* Login form kartı */}
        <motion.div
          className="backdrop-blur-md rounded-2xl p-8 border"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            borderColor: `${selectedHouse.colors.primary}33`,
            boxShadow: `0 0 40px ${selectedHouse.colors.glow}`,
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {/* Form başlığı */}
          <h2 
            className="text-xl text-center mb-8"
            style={{ color: selectedHouse.theme.text }}
          >
            Enter the realm, swear your loyalty
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Raven Address (Email) */}
            <div>
              <label 
                className="block text-sm mb-2 tracking-wide"
                style={{ color: selectedHouse.colors.accent }}
              >
                Raven Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-black/30 border outline-none transition-all duration-300 focus:ring-2"
                style={{
                  borderColor: `${selectedHouse.colors.primary}44`,
                  color: selectedHouse.theme.text,
                }}
                placeholder="your.raven@westeros.com"
                required
              />
            </div>

            {/* Secret Oath (Password) */}
            <div>
              <label 
                className="block text-sm mb-2 tracking-wide"
                style={{ color: selectedHouse.colors.accent }}
              >
                Secret Oath
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-black/30 border outline-none transition-all duration-300 focus:ring-2"
                style={{
                  borderColor: `${selectedHouse.colors.primary}44`,
                  color: selectedHouse.theme.text,
                }}
                placeholder="••••••••"
                required
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full py-4 rounded-lg font-bold text-lg tracking-wider transition-all duration-300 relative overflow-hidden"
              style={{
                backgroundColor: selectedHouse.colors.primary,
                color: selectedHouse.colors.secondary,
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: `0 0 30px ${selectedHouse.colors.glow}`,
              }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  Entering...
                </motion.span>
              ) : (
                'Join the Kingdom'
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Geri dönüş linki */}
        <motion.button
          onClick={() => setCurrentPage('selection')}
          className="mt-6 w-full text-center text-sm opacity-60 hover:opacity-100 transition-opacity"
          style={{ color: selectedHouse.colors.primary }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1 }}
        >
          ← Choose a different house
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default LoginPage;

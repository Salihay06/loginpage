/**
 * House Context
 * Seçilen hanedan için global state yönetimi
 */

import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { getHouseById } from '../data/houses';
import type { HouseName, House } from '../data/houses';

// Context için tip tanımlaması
interface HouseContextType {
  selectedHouse: House | null;
  selectHouse: (houseName: HouseName) => void;
  clearHouse: () => void;
  currentPage: 'selection' | 'login' | 'welcome';
  setCurrentPage: (page: 'selection' | 'login' | 'welcome') => void;
}

// Context oluşturma
const HouseContext = createContext<HouseContextType | undefined>(undefined);

// Provider bileşeni
interface HouseProviderProps {
  children: ReactNode;
}

export const HouseProvider: React.FC<HouseProviderProps> = ({ children }) => {
  // Seçilen hanedan state'i
  const [selectedHouse, setSelectedHouse] = useState<House | null>(null);
  // Mevcut sayfa state'i
  const [currentPage, setCurrentPage] = useState<'selection' | 'login' | 'welcome'>('selection');

  // Hanedan seçme fonksiyonu
  const selectHouse = (houseName: HouseName) => {
    const house = getHouseById(houseName);
    if (house) {
      setSelectedHouse(house);
    }
  };

  // Hanedan seçimini temizleme
  const clearHouse = () => {
    setSelectedHouse(null);
    setCurrentPage('selection');
  };

  return (
    <HouseContext.Provider
      value={{
        selectedHouse,
        selectHouse,
        clearHouse,
        currentPage,
        setCurrentPage,
      }}
    >
      {children}
    </HouseContext.Provider>
  );
};

// Custom hook - context kullanımı için
export const useHouse = (): HouseContextType => {
  const context = useContext(HouseContext);
  if (!context) {
    throw new Error('useHouse must be used within a HouseProvider');
  }
  return context;
};

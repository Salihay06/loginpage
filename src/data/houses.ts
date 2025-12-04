/**
 * House Types and Data
 * Game of Thrones hanedanları için tip tanımlamaları ve veriler
 */

// Hanedan isimleri için tip
export type HouseName = 'stark' | 'targaryen' | 'lannister' | 'baratheon';

// Hanedan bilgileri için arayüz
export interface House {
  id: HouseName;
  name: string;
  emoji: string;
  animal: string;
  motto: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  theme: {
    background: string;
    text: string;
    title: string;
    welcomeMessage: string;
  };
}

// Tüm hanedanların verileri
export const houses: House[] = [
  {
    id: 'stark',
    name: 'Stark',
    emoji: '🐺',
    animal: 'Direwolf',
    motto: 'Winter is coming.',
    colors: {
      primary: '#e5e7eb',    // Beyaz/Gri
      secondary: '#6b7280',  // Gri
      accent: '#93c5fd',     // Buz mavisi
      glow: 'rgba(147, 197, 253, 0.6)',
    },
    theme: {
      background: 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 50%, #1e293b 100%)',
      text: '#e5e7eb',
      title: 'THE NORTH REMEMBERS',
      welcomeMessage: 'Welcome to House Stark, my lord. The North stands with you.',
    },
  },
  {
    id: 'targaryen',
    name: 'Targaryen',
    emoji: '🐲',
    animal: 'Dragon',
    motto: 'Fire and Blood.',
    colors: {
      primary: '#dc2626',    // Kırmızı
      secondary: '#0a0a0a',  // Siyah
      accent: '#f97316',     // Turuncu/Alev
      glow: 'rgba(220, 38, 38, 0.6)',
    },
    theme: {
      background: 'linear-gradient(135deg, #450a0a 0%, #0a0a0a 50%, #1c0a0a 100%)',
      text: '#fca5a5',
      title: 'FIRE AND BLOOD',
      welcomeMessage: 'Welcome to House Targaryen, Khaleesi. Dragons await your command.',
    },
  },
  {
    id: 'lannister',
    name: 'Lannister',
    emoji: '🦁',
    animal: 'Lion',
    motto: 'Hear Me Roar.',
    colors: {
      primary: '#fbbf24',    // Altın
      secondary: '#991b1b',  // Koyu kırmızı
      accent: '#fcd34d',     // Açık altın
      glow: 'rgba(251, 191, 36, 0.6)',
    },
    theme: {
      background: 'linear-gradient(135deg, #451a03 0%, #1c1917 50%, #292524 100%)',
      text: '#fef3c7',
      title: 'A LANNISTER ALWAYS PAYS HIS DEBTS',
      welcomeMessage: 'Welcome to House Lannister, my lord. Gold and power are yours.',
    },
  },
  {
    id: 'baratheon',
    name: 'Baratheon',
    emoji: '🦌',
    animal: 'Stag',
    motto: 'Ours is the Fury.',
    colors: {
      primary: '#0a0a0a',    // Siyah
      secondary: '#eab308',  // Sarı
      accent: '#facc15',     // Parlak sarı
      glow: 'rgba(234, 179, 8, 0.6)',
    },
    theme: {
      background: 'linear-gradient(135deg, #1c1917 0%, #0a0a0a 50%, #18181b 100%)',
      text: '#fef9c3',
      title: 'OURS IS THE FURY',
      welcomeMessage: 'Welcome to House Baratheon, my lord. The fury of the storm is yours.',
    },
  },
];

// Hanedan ID'sine göre hanedan bilgisi getir
export const getHouseById = (id: HouseName): House | undefined => {
  return houses.find(house => house.id === id);
};

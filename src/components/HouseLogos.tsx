/**
 * House Logos - Game of Thrones Orijinal Logolar
 * Gerçek PNG logolar
 */

import React from 'react';

interface LogoProps {
  className?: string;
}

// Stark Direwolf Logosu
export const StarkLogo: React.FC<LogoProps> = ({ className = "w-24 h-24" }) => (
  <img 
    src="https://e0.pxfuel.com/wallpapers/48/286/desktop-wallpaper-png-house-stark-logo-in-game-of-thrones-thumbnail.jpg"
    alt="House Stark"
    className={`${className} object-contain`}
  />
);

// Targaryen Dragon Logosu
export const TargaryenLogo: React.FC<LogoProps> = ({ className = "w-24 h-24" }) => (
  <img 
    src="https://thumbs.dreamstime.com/b/targaryen-house-game-thrones-george-r-r-martin-s-best-selling-book-series-song-ice-fire-brought-to-screen-as-144508703.jpg"
    alt="House Targaryen"
    className={`${className} object-contain`}
  />
);

// Lannister Lion Logosu
export const LannisterLogo: React.FC<LogoProps> = ({ className = "w-24 h-24" }) => (
  <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAW7ZJL7aGB6cC1xOvjbwpftYHyDE9C4uztw&s"
    alt="House Lannister"
    className={`${className} object-contain`}
  />
);

// Baratheon Stag Logosu
export const BaratheonLogo: React.FC<LogoProps> = ({ className = "w-24 h-24" }) => (
  <img 
    src="https://www.shutterstock.com/image-vector/redraw-house-baratheon-heraldic-sign-600nw-692312419.jpg"
    alt="House Baratheon"
    className={`${className} object-contain`}
  />
);

// Logo seçici - hanedan ID'sine göre logo döndürür
export const getHouseLogo = (houseId: string, className?: string) => {
  switch (houseId) {
    case 'stark':
      return <StarkLogo className={className} />;
    case 'targaryen':
      return <TargaryenLogo className={className} />;
    case 'lannister':
      return <LannisterLogo className={className} />;
    case 'baratheon':
      return <BaratheonLogo className={className} />;
    default:
      return null;
  }
};

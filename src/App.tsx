/**
 * Game of Thrones House Selection App
 * Ana uygulama bileşeni - sayfa geçişlerini yönetir
 */

import { AnimatePresence } from 'framer-motion';
import { HouseProvider, useHouse } from './context/HouseContext';

// Sayfalar
import HouseSelection from './pages/HouseSelection';
import LoginPage from './pages/LoginPage';
import WelcomePage from './pages/WelcomePage';

// Sayfa geçişlerini yöneten iç bileşen
const AppContent: React.FC = () => {
  const { currentPage } = useHouse();

  return (
    <AnimatePresence mode="wait">
      {currentPage === 'selection' && <HouseSelection key="selection" />}
      {currentPage === 'login' && <LoginPage key="login" />}
      {currentPage === 'welcome' && <WelcomePage key="welcome" />}
    </AnimatePresence>
  );
};

// Ana App bileşeni
function App() {
  return (
    <HouseProvider>
      <div className="min-h-screen w-full">
        <AppContent />
      </div>
    </HouseProvider>
  );
}

export default App;

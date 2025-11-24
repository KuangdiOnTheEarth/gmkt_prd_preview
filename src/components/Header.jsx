import React from 'react';

function Header({ t, onPageChange }) {
  const handleLogoClick = () => {
    if (onPageChange) {
      onPageChange('home');
    }
  };

  return (
    <header className="bg-gray-800 text-white px-6 py-3 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleLogoClick}
          >
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="font-bold text-lg">market 광고센터</span>
          </div>
          <nav className="flex space-x-6">
            <a href="#" className="hover:text-orange-400 transition-colors">{t.adCreation}</a>
            <a href="#" className="hover:text-orange-400 transition-colors">{t.adManagement}</a>
            <a href="#" className="hover:text-orange-400 transition-colors">{t.adReport}</a>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm">{t.profile}</span>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm">🔔</span>
          </div>
          <span className="text-sm">{t.notifications}</span>
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">1</span>
          </div>
          <span className="text-sm">{t.help}</span>
          <span className="text-sm">{t.settings}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;

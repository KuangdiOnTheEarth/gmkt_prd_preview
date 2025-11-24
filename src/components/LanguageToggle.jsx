import React from 'react';

function LanguageToggle({ language, onToggle }) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={onToggle}
        className="bg-yellow-500 hover:bg-yellow-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        title={language === 'ko' ? 'English' : '한국어'}
      >
        <span className="font-bold text-sm">
          {language === 'ko' ? 'EN' : '한'}
        </span>
      </button>
    </div>
  );
}

export default LanguageToggle;

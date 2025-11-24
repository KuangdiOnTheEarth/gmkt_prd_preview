import React from 'react';

function HeroBanner({ t }) {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-8 m-6 rounded-lg relative overflow-hidden">
      <div className="relative z-10">
        <div className="mb-4">
          <span className="text-sm opacity-80">{t.heroTitle.split(' ')[0]} {t.heroTitle.split(' ')[1]} 하셨나요?</span>
        </div>
        <h1 className="text-3xl font-bold mb-2">
          {t.heroTitle}
        </h1>
        <h2 className="text-2xl font-bold mb-6">
          {t.heroSubtitle}
        </h2>
        <div className="flex space-x-4">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            {t.viewPromotion}
          </button>
          <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors">
            <span className="mr-2">⬇️</span>
            {t.guideView}
          </button>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-4 right-8 w-4 h-4 bg-yellow-400 rounded-full"></div>
      <div className="absolute top-12 right-16 w-2 h-2 bg-green-400 rounded-full"></div>
      <div className="absolute bottom-8 left-8 w-3 h-3 bg-pink-400 rounded-full"></div>
      <div className="absolute bottom-16 right-12 w-6 h-6 bg-purple-400 rounded-full opacity-50"></div>
    </section>
  );
}

export default HeroBanner;

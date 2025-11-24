import React from 'react';

function PromotionBanner({ t }) {
  return (
    <section className="bg-gradient-to-r from-pink-400 to-pink-500 text-white p-8 m-6 rounded-lg relative overflow-hidden">
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-4">
          <div className="text-4xl">💝</div>
          <div>
            <h2 className="text-xl font-bold mb-1">{t.promotionTitle}</h2>
            <p className="text-lg">{t.promotionSubtitle}</p>
          </div>
        </div>
        <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-lg font-medium transition-colors">
          {t.learnMore} <span className="ml-2">▶</span>
        </button>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-4 right-8 w-3 h-3 bg-yellow-300 rounded-full"></div>
      <div className="absolute bottom-4 left-8 w-2 h-2 bg-blue-300 rounded-full"></div>
      <div className="absolute top-8 left-1/3 w-4 h-4 bg-green-300 rounded-full opacity-60"></div>
    </section>
  );
}

export default PromotionBanner;
